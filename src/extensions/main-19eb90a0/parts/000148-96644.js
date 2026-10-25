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
      function I(e) {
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
              if (s < 128) t += I(s) ? n : l[s];else if (s < 55296 || s > 57343) t += u(s);else if (s <= 56319 && r + 1 < e.length) {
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
              if (s < 128) t += I(s) ? n : l[s];else if (s < 55296 || s > 57343) t += u(s);else if (s <= 56319 && r + 1 < e.length) {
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
    53742(e, t, r) {
      "use strict";

      r.d(t, {
        m2: () => i,
        NR: () => a,
        Z9: () => M,
        n_: () => q,
        HD: () => J,
        Ds: () => P,
        hK: () => d,
        sl: () => T,
        cV: () => A,
        cb: () => c,
        $C: () => p,
        u1: () => m,
        zf: () => f,
        v0: () => S,
        WL: () => g,
        xI: () => k,
        S: () => E,
        GU: () => x,
        N8: () => b,
        ZZ: () => v,
        eu: () => y,
        ae: () => O
      });
      var n = r(29017),
        s = r(34230),
        o = r.cjs((function (e, t) {
          const r = "undefined" != typeof Buffer,
            n = /"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/,
            s = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
          function o(e, t, o) {
            null == o && null !== t && "object" == typeof t && (o = t, t = void 0), r && Buffer.isBuffer(e) && (e = e.toString()), e && 65279 === e.charCodeAt(0) && (e = e.slice(1));
            const a = JSON.parse(e, t);
            if (null === a || "object" != typeof a) return a;
            const c = o && o.protoAction || "error",
              l = o && o.constructorAction || "error";
            if ("ignore" === c && "ignore" === l) return a;
            if ("ignore" !== c && "ignore" !== l) {
              if (!1 === n.test(e) && !1 === s.test(e)) return a;
            } else if ("ignore" !== c && "ignore" === l) {
              if (!1 === n.test(e)) return a;
            } else if (!1 === s.test(e)) return a;
            return i(a, {
              protoAction: c,
              constructorAction: l,
              safe: o && o.safe
            });
          }
          function i(e, {
            protoAction: t = "error",
            constructorAction: r = "error",
            safe: n
          } = {}) {
            let s = [e];
            for (; s.length;) {
              const e = s;
              s = [];
              for (const o of e) {
                if ("ignore" !== t && Object.prototype.hasOwnProperty.call(o, "__proto__")) {
                  if (!0 === n) return null;
                  if ("error" === t) throw new SyntaxError("Object contains forbidden prototype property");
                  delete o.__proto__;
                }
                if ("ignore" !== r && Object.prototype.hasOwnProperty.call(o, "constructor") && Object.prototype.hasOwnProperty.call(o.constructor, "prototype")) {
                  if (!0 === n) return null;
                  if ("error" === r) throw new SyntaxError("Object contains forbidden prototype property");
                  delete o.constructor;
                }
                for (const e in o) {
                  const t = o[e];
                  t && "object" == typeof t && s.push(t);
                }
              }
            }
            return e;
          }
          function a(e, t, r) {
            const n = Error.stackTraceLimit;
            Error.stackTraceLimit = 0;
            try {
              return o(e, t, r);
            } finally {
              Error.stackTraceLimit = n;
            }
          }
          e.exports = a, e.exports.default = a, e.exports.parse = a, e.exports.safeParse = function (e, t) {
            const r = Error.stackTraceLimit;
            Error.stackTraceLimit = 0;
            try {
              return o(e, t, {
                safe: !0
              });
            } catch (e) {
              return null;
            } finally {
              Error.stackTraceLimit = r;
            }
          }, e.exports.scan = i;
        }));
      function i(...e) {
        return e.reduce((e, t) => ({
          ...e,
          ...(null != t ? t : {})
        }), {});
      }
      function a(e) {
        return new ReadableStream({
          async pull(t) {
            try {
              const {
                value: r,
                done: n
              } = await e.next();
              n ? t.close() : t.enqueue(r);
            } catch (e) {
              t.error(e);
            }
          },
          cancel() {}
        });
      }
      async function c(e) {
        return null == e ? Promise.resolve() : new Promise(t => setTimeout(t, e));
      }
      function l() {
        let e,
          t,
          r,
          n = "",
          s = [];
        function o(e, t) {
          if ("" === e) return void i(t);
          if (e.startsWith(":")) return;
          const r = e.indexOf(":");
          if (-1 === r) return void a(e, "");
          const n = r + 1;
          a(e.slice(0, r), n < e.length && " " === e[n] ? e.slice(n + 1) : e.slice(n));
        }
        function i(n) {
          s.length > 0 && (n.enqueue({
            event: e,
            data: s.join("\n"),
            id: t,
            retry: r
          }), s = [], e = void 0, r = void 0);
        }
        function a(n, o) {
          switch (n) {
            case "event":
              e = o;
              break;
            case "data":
              s.push(o);
              break;
            case "id":
              t = o;
              break;
            case "retry":
              const n = parseInt(o, 10);
              isNaN(n) || (r = n);
          }
        }
        return new TransformStream({
          transform(e, t) {
            const {
              lines: r,
              incompleteLine: s
            } = function (e, t) {
              const r = [];
              let n = e;
              for (let e = 0; e < t.length;) {
                const s = t[e++];
                "\n" === s ? (r.push(n), n = "") : "\r" === s ? (r.push(n), n = "", "\n" === t[e] && e++) : n += s;
              }
              return {
                lines: r,
                incompleteLine: n
              };
            }(n, e);
            n = s;
            for (let e = 0; e < r.length; e++) o(r[e], t);
          },
          flush(e) {
            o(n, e), i(e);
          }
        });
      }
      function u(e) {
        const t = {};
        return e.headers.forEach((e, r) => {
          t[r] = e;
        }), t;
      }
      var d = ({
          prefix: e,
          size: t = 16,
          alphabet: r = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
          separator: o = "-"
        } = {}) => {
          const i = (0, s.customAlphabet)(r, t);
          if (null == e) return i;
          if (r.includes(o)) throw new n.Di({
            argument: "separator",
            message: `The separator "${o}" must not be part of the alphabet "${r}".`
          });
          return t => `${e}${o}${i(t)}`;
        },
        p = d();
      function m(e) {
        return null == e ? "unknown error" : "string" == typeof e ? e : e instanceof Error ? e.message : JSON.stringify(e);
      }
      function h(e) {
        return Object.fromEntries(Object.entries(e).filter(([e, t]) => null != t));
      }
      function f(e) {
        return e instanceof Error && ("AbortError" === e.name || "TimeoutError" === e.name);
      }
      function g({
        apiKey: e,
        environmentVariableName: t,
        apiKeyParameterName: r = "apiKey",
        description: s
      }) {
        if ("string" == typeof e) return e;
        if (null != e) throw new n.Kq({
          message: `${s} API key must be a string.`
        });
        if ("undefined" == typeof process) throw new n.Kq({
          message: `${s} API key is missing. Pass it using the '${r}' parameter. Environment variables is not supported in this environment.`
        });
        if (null == (e = process.env[t])) throw new n.Kq({
          message: `${s} API key is missing. Pass it using the '${r}' parameter or the ${t} environment variable.`
        });
        if ("string" != typeof e) throw new n.Kq({
          message: `${s} API key must be a string. The value of the ${t} environment variable is not a string.`
        });
        return e;
      }
      var y = Symbol.for("vercel.ai.validator");
      function w(e) {
        return function (e) {
          return "object" == typeof e && null !== e && y in e && !0 === e[y] && "validate" in e;
        }(e) ? e : (t = e, r = e => {
          const r = t.safeParse(e);
          return r.success ? {
            success: !0,
            value: r.data
          } : {
            success: !1,
            error: r.error
          };
        }, {
          [y]: !0,
          validate: r
        });
        var t, r;
      }
      function v({
        value: e,
        schema: t
      }) {
        const r = w(t);
        try {
          if (null == r.validate) return {
            success: !0,
            value: e
          };
          const t = r.validate(e);
          return t.success ? t : {
            success: !1,
            error: n.iM.wrap({
              value: e,
              cause: t.error
            })
          };
        } catch (t) {
          return {
            success: !1,
            error: n.iM.wrap({
              value: e,
              cause: t
            })
          };
        }
      }
      function _({
        text: e,
        schema: t
      }) {
        try {
          const r = o.parse(e);
          return null == t ? r : function ({
            value: e,
            schema: t
          }) {
            const r = v({
              value: e,
              schema: t
            });
            if (!r.success) throw n.iM.wrap({
              value: e,
              cause: r.error
            });
            return r.value;
          }({
            value: r,
            schema: t
          });
        } catch (t) {
          if (n.u6.isInstance(t) || n.iM.isInstance(t)) throw t;
          throw new n.u6({
            text: e,
            cause: t
          });
        }
      }
      function b({
        text: e,
        schema: t
      }) {
        try {
          const r = o.parse(e);
          if (null == t) return {
            success: !0,
            value: r,
            rawValue: r
          };
          const n = v({
            value: r,
            schema: t
          });
          return n.success ? {
            ...n,
            rawValue: r
          } : n;
        } catch (t) {
          return {
            success: !1,
            error: n.u6.isInstance(t) ? t : new n.u6({
              text: e,
              cause: t
            })
          };
        }
      }
      function S(e) {
        try {
          return o.parse(e), !0;
        } catch (e) {
          return !1;
        }
      }
      function k({
        provider: e,
        providerOptions: t,
        schema: r
      }) {
        if (null == (null == t ? void 0 : t[e])) return;
        const s = v({
          value: t[e],
          schema: r
        });
        if (!s.success) throw new n.Di({
          argument: "providerOptions",
          message: `invalid ${e} provider options`,
          cause: s.error
        });
        return s.value;
      }
      var I = () => globalThis.fetch,
        x = async ({
          url: e,
          headers: t,
          body: r,
          failedResponseHandler: n,
          successfulResponseHandler: s,
          abortSignal: o,
          fetch: i
        }) => C({
          url: e,
          headers: {
            "Content-Type": "application/json",
            ...t
          },
          body: {
            content: JSON.stringify(r),
            values: r
          },
          failedResponseHandler: n,
          successfulResponseHandler: s,
          abortSignal: o,
          fetch: i
        }),
        E = async ({
          url: e,
          headers: t,
          formData: r,
          failedResponseHandler: n,
          successfulResponseHandler: s,
          abortSignal: o,
          fetch: i
        }) => C({
          url: e,
          headers: t,
          body: {
            content: r,
            values: Object.fromEntries(r.entries())
          },
          failedResponseHandler: n,
          successfulResponseHandler: s,
          abortSignal: o,
          fetch: i
        }),
        C = async ({
          url: e,
          headers: t = {},
          body: r,
          successfulResponseHandler: s,
          failedResponseHandler: o,
          abortSignal: i,
          fetch: a = I()
        }) => {
          try {
            const c = await a(e, {
                method: "POST",
                headers: h(t),
                body: r.content,
                signal: i
              }),
              l = u(c);
            if (!c.ok) {
              let t;
              try {
                t = await o({
                  response: c,
                  url: e,
                  requestBodyValues: r.values
                });
              } catch (t) {
                if (f(t) || n.hL.isInstance(t)) throw t;
                throw new n.hL({
                  message: "Failed to process error response",
                  cause: t,
                  statusCode: c.status,
                  url: e,
                  responseHeaders: l,
                  requestBodyValues: r.values
                });
              }
              throw t.value;
            }
            try {
              return await s({
                response: c,
                url: e,
                requestBodyValues: r.values
              });
            } catch (t) {
              if (t instanceof Error && (f(t) || n.hL.isInstance(t))) throw t;
              throw new n.hL({
                message: "Failed to process successful response",
                cause: t,
                statusCode: c.status,
                url: e,
                responseHeaders: l,
                requestBodyValues: r.values
              });
            }
          } catch (t) {
            if (f(t)) throw t;
            if (t instanceof TypeError && "fetch failed" === t.message) {
              const s = t.cause;
              if (null != s) throw new n.hL({
                message: `Cannot connect to API: ${s.message}`,
                cause: s,
                url: e,
                requestBodyValues: r.values,
                isRetryable: !0
              });
            }
            throw t;
          }
        };
      var T = ({
          errorSchema: e,
          errorToMessage: t,
          isRetryable: r
        }) => async ({
          response: s,
          url: o,
          requestBodyValues: i
        }) => {
          const a = await s.text(),
            c = u(s);
          if ("" === a.trim()) return {
            responseHeaders: c,
            value: new n.hL({
              message: s.statusText,
              url: o,
              requestBodyValues: i,
              statusCode: s.status,
              responseHeaders: c,
              responseBody: a,
              isRetryable: null == r ? void 0 : r(s)
            })
          };
          try {
            const l = _({
              text: a,
              schema: e
            });
            return {
              responseHeaders: c,
              value: new n.hL({
                message: t(l),
                url: o,
                requestBodyValues: i,
                statusCode: s.status,
                responseHeaders: c,
                responseBody: a,
                data: l,
                isRetryable: null == r ? void 0 : r(s, l)
              })
            };
          } catch (e) {
            return {
              responseHeaders: c,
              value: new n.hL({
                message: s.statusText,
                url: o,
                requestBodyValues: i,
                statusCode: s.status,
                responseHeaders: c,
                responseBody: a,
                isRetryable: null == r ? void 0 : r(s)
              })
            };
          }
        },
        P = e => async ({
          response: t
        }) => {
          const r = u(t);
          if (null == t.body) throw new n.Tt({});
          return {
            responseHeaders: r,
            value: t.body.pipeThrough(new TextDecoderStream()).pipeThrough(l()).pipeThrough(new TransformStream({
              transform({
                data: t
              }, r) {
                "[DONE]" !== t && r.enqueue(b({
                  text: t,
                  schema: e
                }));
              }
            }))
          };
        },
        A = e => async ({
          response: t,
          url: r,
          requestBodyValues: s
        }) => {
          const o = await t.text(),
            i = b({
              text: o,
              schema: e
            }),
            a = u(t);
          if (!i.success) throw new n.hL({
            message: "Invalid JSON response",
            cause: i.error,
            statusCode: t.status,
            responseHeaders: a,
            responseBody: o,
            url: r,
            requestBodyValues: s
          });
          return {
            responseHeaders: a,
            value: i.value,
            rawValue: i.rawValue
          };
        },
        J = () => async ({
          response: e,
          url: t,
          requestBodyValues: r
        }) => {
          const s = u(e);
          if (!e.body) throw new n.hL({
            message: "Response body is empty",
            url: t,
            requestBodyValues: r,
            statusCode: e.status,
            responseHeaders: s,
            responseBody: void 0
          });
          try {
            const t = await e.arrayBuffer();
            return {
              responseHeaders: s,
              value: new Uint8Array(t)
            };
          } catch (o) {
            throw new n.hL({
              message: "Failed to read response as array buffer",
              url: t,
              requestBodyValues: r,
              statusCode: e.status,
              responseHeaders: s,
              responseBody: void 0,
              cause: o
            });
          }
        },
        {
          btoa: R,
          atob: B
        } = globalThis;
      function M(e) {
        const t = e.replace(/-/g, "+").replace(/_/g, "/"),
          r = B(t);
        return Uint8Array.from(r, e => e.codePointAt(0));
      }
      function q(e) {
        let t = "";
        for (let r = 0; r < e.length; r++) t += String.fromCodePoint(e[r]);
        return R(t);
      }
      function O(e) {
        return null == e ? void 0 : e.replace(/\/$/, "");
      }
    }