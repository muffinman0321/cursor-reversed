72119(e, t, r) {
      "use strict";

      r.d(t, {
        dM: () => b,
        zF: () => E,
        QO: () => x,
        hq: () => I,
        rX: () => W,
        $B: () => M,
        yz: () => Y
      });
      class n extends Error {
        line;
        column;
        codeblock;
        constructor(e, t) {
          const [r, n] = function (e, t) {
              let r = e.slice(0, t).split(/\r?\n/);
              return [r.length, r.pop().length + 1];
            }(t.toml, t.ptr),
            s = function (e, t, r) {
              let n = e.split(/\r?\n/),
                s = "",
                o = 1 + (0 | Math.log10(t + 1));
              for (let e = t - 1; e <= t + 1; e++) {
                let i = n[e - 1];
                i && (s += e.toString().padEnd(o, " "), s += ":  ", s += i, s += "\n", e === t && (s += " ".repeat(o + r + 2), s += "^\n"));
              }
              return s;
            }(t.toml, r, n);
          super(`Invalid TOML document: ${e}\n\n${s}`, t), this.line = r, this.column = n, this.codeblock = s;
        }
        static x(e, t, r) {
          throw new n(e, {
            toml: t.s,
            ptr: r ?? t.p
          });
        }
      }
      function s(e) {
        let t = e.p,
          r = e.s.charCodeAt(e.p++),
          s = r,
          o = 39 === r,
          i = r === e.s.charCodeAt(e.p) && r === e.s.charCodeAt(e.p + 1);
        i && (10 === (r = e.s.charCodeAt(e.p += 2)) ? e.p++ : 13 === r && 10 === e.s.charCodeAt(e.p + 1) && (e.p += 2));
        let a = "",
          c = e.p,
          l = 0;
        for (; e.p < e.s.length; e.p++) if (r = e.s.charCodeAt(e.p), i && (10 === r || 13 === r && 10 === e.s.charCodeAt(e.p + 1))) l = l && 3;else if (r < 32 && 9 !== r || 127 === r) n.x("control characters are not allowed in strings", e);else {
          if (!(l && 3 !== l || r !== s || i && (e.s.charCodeAt(e.p + 1) !== s || e.s.charCodeAt(e.p + 2) !== s))) {
            if (i && (e.s.charCodeAt(e.p + 3) === s && e.p++, e.s.charCodeAt(e.p + 3) === s && e.p++), !l) {
              let t = e.s.slice(c, e.p);
              a = a ? a + t : t;
            }
            return e.p += i ? 3 : 1, a;
          }
          if (l) {
            if (1 === l) {
              if (120 === r || 117 === r || 85 === r) {
                let t = e.p++ - 1,
                  s = 0,
                  o = 120 === r ? 2 : 117 === r ? 4 : 8;
                for (let t = 0; t < o; t++, e.p++) {
                  let t = e.s.charCodeAt(e.p),
                    r = t >= 48 && t <= 57 ? t - 48 : t >= 65 && t <= 70 ? t - 65 + 10 : t >= 97 && t <= 102 ? t - 97 + 10 : -1;
                  r < 0 && n.x("invalid non-hex character in unicode escape", e), s = s << 4 | r;
                }
                (s < 0 || s > 1114111 || s >= 55296 && s <= 57343) && n.x("invalid unicode escape", e, t), a += String.fromCodePoint(s), c = e.p--, l = 0;
              } else !i || 32 !== r && 9 !== r ? (98 === r ? a += "\b" : 116 === r ? a += "\t" : 110 === r ? a += "\n" : 102 === r ? a += "\f" : 114 === r ? a += "\r" : 101 === r ? a += "" : 34 === r ? a += '"' : 92 === r ? a += "\\" : n.x("unrecognised escape sequence", e), c = e.p + 1, l = 0) : l = 2;
            } else 32 !== r && 9 !== r && (2 === l && n.x("invalid escape: only line-ending whitespace may be escaped", e, c), l = o || 92 !== r ? 0 : 1, c = e.p);
          } else o || 92 !== r || (a += e.s.slice(c, c = e.p), l = 1);
        }
        n.x("unfinished string", e, t);
      }
      let o = /^(\d{4}-\d{2}-\d{2})?[Tt ]?(?:(\d{2}):\d{2}(?::\d{2}(?:\.\d+)?)?)?(Z|z|[-+]\d{2}:\d{2})?$/i;
      class i extends Date {
        #C = !1;
        #T = !1;
        #P = null;
        constructor(e, t, r) {
          let n,
            s = !0,
            i = !0,
            a = "Z";
          if ("string" == typeof e) if (t) e: {
            if (t < 3) {
              if (+e.slice(11, 13) > 23) {
                e = "";
                break e;
              }
              2 === t ? (a = null, e += "Z") : 90 !== (n = e.charCodeAt(e.length - 1)) && 122 !== n && (a = e.slice(e.length - 6)), r && (e = e.slice(0, 10) + "T" + e.slice(11));
            } else 4 === t && (e = +e.slice(0, 2) > 23 ? "" : `0000-01-01T${e}Z`);
            s = 4 !== t, i = 3 !== t;
          } else {
            let t = e.match(o);
            t ? (t[1] || (s = !1, e = `0000-01-01T${e}`), i = !!t[2], i && " " === e[10] && (e = e.replace(" ", "T")), t[2] && +t[2] > 23 ? e = "" : (a = t[3] || null, !a && i && (e += "Z"))) : e = "";
          }
          super(e), isNaN(this.getTime()) || (this.#C = s, this.#T = i, this.#P = a);
        }
        isDateTime() {
          return this.#C && this.#T;
        }
        isLocal() {
          return !this.#C || !this.#T || !this.#P;
        }
        isDate() {
          return this.#C && !this.#T;
        }
        isTime() {
          return this.#T && !this.#C;
        }
        isValid() {
          return this.#C || this.#T;
        }
        toISOString() {
          let e = super.toISOString();
          if (this.isDate()) return e.slice(0, 10);
          if (this.isTime()) return e.slice(11, 23);
          if (null === this.#P) return e.slice(0, -1);
          if ("Z" === this.#P || "z" === this.#P) return e;
          let t = 60 * +this.#P.slice(1, 3) + +this.#P.slice(4, 6);
          return t = "-" === this.#P[0] ? t : -t, new Date(this.getTime() - 6e4 * t).toISOString().slice(0, -1) + this.#P;
        }
        static wrapAsOffsetDateTime(e, t = "Z") {
          let r = new i(e);
          return r.#P = t, r;
        }
        static wrapAsLocalDateTime(e) {
          let t = new i(e);
          return t.#P = null, t;
        }
        static wrapAsLocalDate(e) {
          let t = new i(e);
          return t.#T = !1, t.#P = null, t;
        }
        static wrapAsLocalTime(e) {
          let t = new i(e);
          return t.#C = !1, t.#P = null, t;
        }
      }
      function a(e, t = 10) {
        return 16 === t ? e > 47 && e < 58 || e > 64 && e < 71 || e > 96 && e < 103 : e > 47 && e < 48 + t;
      }
      function c(e, t) {
        return 32 === e || 9 === e || 10 === e || 13 === e || t && (e === t || 44 === e) || 35 === e;
      }
      function l(e, t) {
        let r = e.p,
          o = e.s.charCodeAt(e.p);
        if (91 === o || 123 === o) {
          e.d-- || n.x("document contains excessively nested structures. aborting.", e);
          let t = 91 === o ? function (e) {
            let t,
              r = e.p++,
              s = [];
            for (; e.p < e.s.length;) {
              if (f(e), 93 === (t = e.s.charCodeAt(e.p))) return e.p++, s;
              if (s.push(l(e, 93)), f(e), 93 === (t = e.s.charCodeAt(e.p++))) return s;
              44 !== t && n.x("expected comma or end of structure", e, e.p - 1);
            }
            n.x("unfinished array", e, r);
          }(e) : function (e) {
            let t,
              r = e.p++,
              s = Object.create(null),
              o = new Set();
            for (; e.p < e.s.length;) {
              if (f(e), 125 === (t = e.s.charCodeAt(e.p))) return e.p++, s;
              let r,
                i = s,
                a = !1,
                c = e.p,
                u = g(e);
              for (let t = 0; t < u.length; t++) {
                t && (i = a ? i[r] : i[r] = Object.create(null)), r = u[t], (a = Object.hasOwn(i, r)) && ("object" != typeof i[r] || o.has(i[r])) && n.x("trying to redefine an already defined value", e, c);
                let s = "__proto__" === r;
                if (e.uk && (s || "constructor" === r)) {
                  i = 1 !== e.uk && n.x("document contains an unsafe property", e, c);
                  break;
                }
                !a && s && Object.defineProperty(i, r, {
                  enumerable: !0,
                  configurable: !0,
                  writable: !0
                });
              }
              a && n.x("trying to redefine an already defined value", e, c), f(e, !0, !0);
              let d = l(e, 125);
              if (i && "object" == typeof (i[r] = d) && o.add(d), f(e), 125 === (t = e.s.charCodeAt(e.p++))) return s;
              44 !== t && n.x("expected comma or end of structure", e, e.p - 1);
            }
            n.x("unfinished table", e, r);
          }(e);
          return e.d++, t;
        }
        return 34 === o || 39 === o ? s(e) : 116 === o ? (114 === e.s.charCodeAt(++e.p) && 117 === e.s.charCodeAt(++e.p) && 101 === e.s.charCodeAt(++e.p) || n.x("invalid value", e, r), e.p++, !0) : 102 === o ? (97 === e.s.charCodeAt(++e.p) && 108 === e.s.charCodeAt(++e.p) && 115 === e.s.charCodeAt(++e.p) && 101 === e.s.charCodeAt(++e.p) || n.x("invalid value", e, r), e.p++, !1) : 43 === o || 45 === o ? u(e, e.p, e.s.charCodeAt(++e.p), 44 - o, t) : 45 === e.s.charCodeAt(e.p + 4) && 45 === e.s.charCodeAt(e.p + 7) ? function (e, t, r) {
          let s,
            o = e.p++;
          if (!(a(t) && a(e.s.charCodeAt(e.p++)) && a(e.s.charCodeAt(e.p++)) && a(e.s.charCodeAt(e.p++)))) return u(e, e.p = o, t, 0, r);
          e.p += 5, a(e.s.charCodeAt(e.p++)) || n.x("invalid date-time: date part is malformed", e, o);
          if (e.p >= e.s.length || (32 !== (t = e.s.charCodeAt(e.p)) || (s = !0, !a(e.s.charCodeAt(e.p + 1)))) && 84 !== t && 116 !== t) {
            let t = e.s.slice(o, e.p);
            return m(e, t, 3, !1, o);
          }
          58 !== e.s.charCodeAt(e.p += 3) && n.x("invalid date-time: time part is malformed", e, o);
          58 === e.s.charCodeAt(e.p += 3) && (e.p += 3);
          if (46 === e.s.charCodeAt(e.p)) for (; a(e.s.charCodeAt(++e.p)););
          if (t = e.s.charCodeAt(e.p)) {
            if (90 === t || 122 === t) {
              let t = e.s.slice(o, ++e.p);
              return m(e, t, 1, s, o, "[+00:00]");
            }
            if (43 === t || 45 === t) {
              let t = e.s.slice(o, e.p += 6);
              return m(e, t, 1, s, o, !e.ld && "[" + e.s.slice(e.p - 6, e.p) + "]");
            }
          }
          let i = e.s.slice(o, e.p);
          return m(e, i, 2, s, o);
        }(e, o, t) : 58 === e.s.charCodeAt(e.p + 2) ? function (e, t, r) {
          let n = e.p;
          if (!a(t) || !a(e.s.charCodeAt(++e.p))) return u(e, --e.p, t, 0, r);
          58 === e.s.charCodeAt(e.p += 4) && (e.p += 3);
          if (46 === e.s.charCodeAt(e.p)) for (; a(e.s.charCodeAt(++e.p)););
          let s = e.s.slice(n, e.p);
          return m(e, s, 4, !1, n);
        }(e, o, t) : u(e, e.p, o, 0, t);
      }
      function u(e, t, r, s, o) {
        let i = r,
          l = 0,
          u = !1;
        if (105 === i) return 110 === e.s.charCodeAt(++e.p) && 102 === e.s.charCodeAt(++e.p) || n.x("invalid value", e, t), e.p++, (s || 1) / 0;
        if (110 === i) return 97 === e.s.charCodeAt(++e.p) && 110 === e.s.charCodeAt(++e.p) || n.x("invalid value", e, t), e.p++, NaN;
        if (48 === i) {
          if (++e.p >= e.s.length || c(i = e.s.charCodeAt(e.p), o)) return !0 === e.bi ? 0n : 0;
          if (!s) {
            if (120 === i) return d(e, t, 16, o);
            if (98 === i) return d(e, t, 2, o);
            if (111 === i) return d(e, t, 8, o);
          }
          46 === i ? l = 2 : 101 === i || 69 === i ? l = 4 : n.x("illegal leading zero", e, t);
        } else a(i) || n.x("invalid value", e, t);
        for (; ++e.p < e.s.length && (i = e.s.charCodeAt(e.p), !c(i, o));) l || (l = 1), 95 === i ? (1 & l || n.x("illegal underscore", e), l += 11, u = !0) : 1 === l && 46 === i ? l = 2 : 1 !== l && 3 !== l || 101 !== i && 69 !== i ? (4 !== l || 43 !== i && 45 !== i) && (a(i) ? l > 9 ? l -= 11 : 1 & l || l++ : n.x("illegal character in numeric literal", e)) : l = 4;
        if (!l) {
          let t = (r - 48) * (s || 1);
          return !0 === e.bi ? BigInt(t) : t;
        }
        1 & l || n.x("unfinished numeric value", e, t);
        let m = e.s.slice(t, e.p);
        return u && (m = m.replaceAll("_", "")), l > 1 ? parseFloat(m) : p(e, m, 10, t);
      }
      function d(e, t, r, s) {
        let o,
          i = 1;
        for (; ++e.p < e.s.length && (o = e.s.charCodeAt(e.p), !c(o, s));) 95 === o ? (1 & i && n.x("illegal underscore", e), i = 3) : a(o, r) ? 1 & i && i-- : n.x("illegal character in numeric literal", e);
        1 & i && n.x("unfinished numeric value", e);
        let l = e.s.slice(t + 2, e.p);
        return i && (l = l.replaceAll("_", "")), p(e, l, r, t);
      }
      function p(e, t, r, s) {
        if (!0 !== e.bi) e: {
          let o = parseInt(t, r);
          if (!Number.isSafeInteger(o)) {
            if (e.bi) break e;
            n.x("integer value cannot be represented losslessly", e, s);
          }
          return o;
        }
        return 10 === r ? BigInt(t) : BigInt((2 === r ? "0b" : 8 === r ? "0o" : "0x") + t);
      }
      function m(e, t, r, s, o, a) {
        if (e.ld) {
          let a = new i(t, r, s);
          return a.isValid() || n.x("invalid date", e, o), a;
        }
        try {
          switch (a && (t += a), r) {
            case 1:
              return Temporal.ZonedDateTime.from(t);
            case 2:
              return Temporal.PlainDateTime.from(t);
            case 3:
              return Temporal.PlainDate.from(t);
            case 4:
              return Temporal.PlainTime.from(t);
          }
        } catch (t) {
          n.x(t instanceof Error ? t.message : "" + t, e, o);
        }
      }
      function h(e) {
        for (; e.p < e.s.length; e.p++) {
          let t = e.s.charCodeAt(e.p);
          if (10 === t) break;
          if (13 === t && 10 === e.s.charCodeAt(e.p + 1)) {
            e.p++;
            break;
          }
          (t < 32 && 9 !== t || 127 === t) && n.x("control characters are not allowed in comments", e);
        }
      }
      function f(e, t, r) {
        let n;
        for (; e.p < e.s.length;) {
          for (; e.p < e.s.length && (32 === (n = e.s.charCodeAt(e.p)) || 9 === n || !t && (10 === n || 13 === n && 10 === e.s.charCodeAt(e.p + 1)));) e.p++;
          if (r || 35 !== n) break;
          h(e);
        }
      }
      function g(e, t = 61) {
        let r,
          o,
          i = 0,
          a = [],
          c = e.s.charCodeAt(r = e.p);
        do {
          if (c === t) return i || n.x("unexpected end of key", e), 1 === i && a.push(e.s.slice(o, e.p)), e.p++, a;
          46 === c ? (i || n.x("illegal empty bare key", e), 1 === i && a.push(e.s.slice(o, e.p)), i = 0) : i || 34 !== c && 39 !== c ? 32 === c || 9 === c ? 1 === i && (a.push(e.s.slice(o, e.p)), i = 2) : 2 === i || c < 48 && 45 !== c || c > 57 && c < 65 || c > 90 && c < 97 && 95 !== c || c > 122 ? n.x("illegal character in key", e) : i || (i = 1, o = e.p) : (c === e.s.charCodeAt(e.p + 1) && c === e.s.charCodeAt(e.p + 2) && n.x("illegal quoted key: multiline strings are not allowed", e), a.push(s(e)), i = 2, e.p--);
        } while (c = e.s.charCodeAt(++e.p));
        n.x("incomplete key-value: cannot find end of key", e, r);
      }
      function y(e, t, r, n, s) {
        let o,
          i,
          a = r,
          c = n,
          l = !1;
        for (let r = 0; r < t.length; r++) {
          if (r) {
            if (a = l ? a[o] : a[o] = Object.create(null), c = (i = c[o]).c, 0 === s && (1 === i.t || 2 === i.t)) return null;
            if (2 === i.t) {
              let e = a.length - 1;
              a = a[e], c = c[e].c;
            }
          }
          if (o = t[r], (l = Object.hasOwn(a, o)) && 0 === c[o]?.t && c[o]?.d) return null;
          if (!l) {
            let n = "__proto__" === o;
            if (e.uk && (n || "constructor" === o)) return !1;
            n && (Object.defineProperty(a, o, {
              enumerable: !0,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(c, o, {
              enumerable: !0,
              configurable: !0,
              writable: !0
            })), c[o] = {
              t: r < t.length - 1 && 2 === s ? 3 : s,
              d: !1,
              i: 0,
              c: Object.create(null)
            };
          }
        }
        if (i = c[o], i.t !== s && (1 !== s || 3 !== i.t)) return null;
        if (2 === s && (i.d || (i.d = !0, a[o] = []), a[o].push(a = Object.create(null)), i.c[i.i++] = i = {
          t: 1,
          d: !1,
          i: 0,
          c: Object.create(null)
        }), i.d) return null;
        if (i.d = !0, 1 === s) a = l ? a[o] : a[o] = Object.create(null);else if (0 === s && l) return null;
        return [o, a, i.c];
      }
      function w(e, t, r) {
        null !== t && 2 !== e.uk || n.x(null === t ? "trying to redefine an already defined table or value" : "document contains an unsafe property", e, r);
      }
      var v = r(17479),
        _ = r(55448);
      class b extends Error {
        constructor() {
          super(...arguments), this.name = "PrivateInferenceConfigError";
        }
      }
      const S = ["CURSOR_PRIVATE_INFERENCE_BASE_URL", "CURSOR_PRIVATE_INFERENCE_MODEL", "CURSOR_PRIVATE_INFERENCE_API_KEY", "CURSOR_PRIVATE_INFERENCE_API_KEY_HELPER", "CURSOR_PRIVATE_INFERENCE_TOKEN_LIMIT", "CURSOR_PRIVATE_INFERENCE_API_SHAPE"],
        k = "responses";
      function I(e) {
        const t = e?.trim();
        return t || void 0;
      }
      function x(e) {
        return S.some(t => void 0 !== I(e[t]));
      }
      function E(e) {
        throw new b(`Private inference config: ${e}`);
      }
      function C(e) {
        return null === e || "object" != typeof e || Array.isArray(e);
      }
      function T(e, t) {
        return (null === e || "object" != typeof e || Array.isArray(e)) && E(t), Object.entries(e);
      }
      function P(e, t) {
        if (void 0 !== e) return "string" == typeof e && "" !== e.trim() || E(`${t} must be a non-empty string`), e.trim();
      }
      function A(e, t) {
        if (void 0 !== e) return ("number" != typeof e || !Number.isSafeInteger(e) || e <= 0) && E(`${t} must be a positive integer`), e;
      }
      function J(e, t) {
        if (void 0 !== e) return "boolean" != typeof e && E(`${t} must be a boolean`), e;
      }
      function R(e, t) {
        if (void 0 === e) return;
        const r = {};
        for (const [n, s] of T(e, `${t} must be a table of string values`)) "string" != typeof s && E(`${t} must be a table of string values`), r[n] = s;
        return r;
      }
      function B(e, t) {
        if (void 0 === e) return;
        const r = Array.isArray(e) ? e : [e];
        return 0 === r.length && E(`${t} must name at least one environment variable`), r.map(e => ("string" == typeof e && "" !== e.trim() || E(`${t} must be an environment variable name or a list of names`), e.trim()));
      }
      function M(e) {
        const t = new Set(),
          r = [];
        for (const n of e.models) t.has(n.endpoint.baseUrl) || (t.add(n.endpoint.baseUrl), r.push(n.endpoint.baseUrl));
        return r;
      }
      const q = [{
        key: "api_key",
        reason: "secrets don't belong in the file; use env_key (an environment variable name) or [auth] auth_provider_command (an executable that prints the key)"
      }, {
        key: "query_params",
        reason: "not supported on the private path yet"
      }, {
        key: "env_http_headers",
        reason: "not supported on the private path yet"
      }];
      function O(e, t) {
        for (const {
          key: r,
          reason: n
        } of q) void 0 !== (0, _.Z)(e, r) && E(`${t}.${r} is not supported — ${n}`);
        return {
          baseUrl: P((0, _.Z)(e, "base_url"), `${t}.base_url`),
          apiBaseUrl: P((0, _.Z)(e, "api_base_url"), `${t}.api_base_url`),
          apiBackend: P((0, _.Z)(e, "api_backend"), `${t}.api_backend`),
          envKeys: B((0, _.Z)(e, "env_key"), `${t}.env_key`),
          headers: R((0, _.Z)(e, "extra_headers"), `${t}.extra_headers`),
          authProvider: P((0, _.Z)(e, "auth_provider"), `${t}.auth_provider`),
          inlineAuthHelper: t.startsWith("model_providers.") ? D((0, _.Z)(e, "auth"), `${t}.auth`) : void 0
        };
      }
      function D(e, t) {
        if (void 0 === e) return;
        C(e) && E(`${t} must be a table`);
        const r = P((0, _.Z)(e, "command"), `${t}.command`);
        void 0 === r && E(`${t}.command is required`);
        const n = function (e, t) {
            if (void 0 === e) return;
            Array.isArray(e) && e.every(e => "string" == typeof e) || E(`${t} must be an array of strings`);
            return e;
          }((0, _.Z)(e, "args"), `${t}.args`),
          s = A((0, _.Z)(e, "token_ttl_secs"), `${t}.token_ttl_secs`),
          o = A((0, _.Z)(e, "timeout_secs"), `${t}.timeout_secs`);
        return {
          command: r,
          ...(void 0 === n ? {} : {
            args: n
          }),
          ...(void 0 === s ? {} : {
            tokenTtlSecs: s
          }),
          ...(void 0 === o ? {} : {
            timeoutSecs: Math.min(600, Math.max(1, o))
          })
        };
      }
      function N(e, t, r) {
        const n = J((0, _.Z)(e, "supports_reasoning_effort"), `${t}.supports_reasoning_effort`),
          s = function (e, t) {
            if (void 0 === e) return;
            const r = `${t} must be a non-empty list of [[${t}]] rungs (id, optional value, label, default)`;
            Array.isArray(e) || E(r);
            const n = new Set();
            let s;
            const o = e.map((e, r) => {
                const o = `${t}[${r}]`;
                C(e) && E(`${o} must be a table`);
                const i = P((0, _.Z)(e, "id"), `${o}.id`);
                void 0 === i && E(`${o}.id is required`), n.has(i) && E(`${t} lists rung "${i}" more than once`), n.add(i), J((0, _.Z)(e, "default"), `${o}.default`) && (void 0 !== s && E(`${t} flags more than one rung default = true`), s = i);
                const a = P((0, _.Z)(e, "label"), `${o}.label`);
                return {
                  id: i,
                  value: P((0, _.Z)(e, "value"), `${o}.value`) ?? i,
                  ...(void 0 === a ? {} : {
                    label: a
                  })
                };
              }),
              i = o[0];
            return void 0 === i && E(r), {
              tiers: o,
              firstId: i.id,
              flaggedDefault: s
            };
          }((0, _.Z)(e, "reasoning_efforts"), `${t}.reasoning_efforts`),
          o = P((0, _.Z)(e, "reasoning_effort"), `${t}.reasoning_effort`);
        if (!1 === n) return void 0 === s && void 0 === o || E(`${t}.supports_reasoning_effort = false contradicts its reasoning_efforts / reasoning_effort — drop one`), {
          kind: "off"
        };
        const i = s?.flaggedDefault;
        void 0 !== i && void 0 !== o && i !== o && E(`${t}.reasoning_effort = "${o}" disagrees with the rung flagged default = true ("${i}")`);
        const a = i ?? o ?? r;
        if (void 0 !== s) {
          const e = s.tiers.map(e => e.id);
          return void 0 === a || e.includes(a) || E(`${t}.reasoning_effort "${a}" is not one of its reasoning_efforts (${e.join(", ")})`), {
            kind: "declared",
            tiers: s.tiers,
            defaultTierId: a ?? s.firstId
          };
        }
        return void 0 !== n || void 0 !== o ? {
          kind: "advertised",
          ...(void 0 === a ? {} : {
            defaultTierId: a
          })
        } : void 0;
      }
      function U(e, t, r, n) {
        const s = `model.${e}`,
          o = O(t, s),
          i = P((0, _.Z)(t, "model_provider"), `${s}.model_provider`);
        let a;
        void 0 !== i && (a = r.providers.get(i), void 0 === a && E(`${s}.model_provider names "${i}" but [model_providers.${i}] is not defined`));
        const c = function (e, t) {
          return e.apiBaseUrl ?? t?.apiBaseUrl ?? e.baseUrl ?? t?.baseUrl;
        }(o, a);
        void 0 === c && E(`${s}.base_url is required (on the model or its model_provider; api_base_url is also accepted)`);
        const l = o.apiBackend ?? a?.apiBackend;
        void 0 === l && E(`${s}.api_backend is required — Grok Build defaults to chat_completions, which private inference does not speak; set api_backend = "${k}" on the model or its model_provider`), l !== k && E(`${s}.api_backend = "${l}" is not supported — private inference speaks the OpenAI Responses API only; set api_backend = "${k}"`);
        const u = function (...e) {
            const t = new Map();
            for (const r of e) for (const [e, n] of Object.entries(r ?? {})) t.set(e.toLowerCase(), [e, n]);
            return 0 === t.size ? void 0 : Object.fromEntries(t.values());
          }(r.headers, a?.headers, o.headers),
          d = o.envKeys ?? a?.envKeys;
        let p = {};
        for (const e of d ?? []) {
          const t = Object.hasOwn(n, e) ? I(n[e]) : void 0;
          if (void 0 !== t) {
            p = {
              apiKey: t
            };
            break;
          }
        }
        if (void 0 === p.apiKey) {
          const e = function (e, t, r, n, s) {
            if (void 0 !== e.authProvider) return F(e.authProvider, n, s);
            if (void 0 !== t?.authProvider) return F(t.authProvider, n, `model_providers.${r ?? "unknown"}`);
            if (void 0 !== t?.inlineAuthHelper) return t.inlineAuthHelper;
            return n.authProviderHelper;
          }(o, a, i, r, s);
          void 0 !== e ? p = {
            apiKeyHelper: e
          } : void 0 !== d && E(`${s}.env_key names ${d.join(", ")} but none is set, and no auth_provider or [auth] auth_provider_command is configured`);
        }
        return {
          baseUrl: c,
          ...p,
          ...(void 0 === u ? {} : {
            headers: u
          })
        };
      }
      function F(e, t, r) {
        const n = t.authProviders.get(e);
        return void 0 === n && E(`${r}.auth_provider names "${e}" but [auth_provider.${e}] is not defined`), n;
      }
      function $(e, t, r) {
        const n = new Map();
        if (void 0 === e) return n;
        for (const [s, o] of T(e, `${t} must be a table of [${t}.<name>] tables`)) C(o) && E(`${t}.${s} must be a table`), n.set(s, r(o, s));
        return n;
      }
      function L(e) {
        return $(e, "model_providers", (e, t) => O(e, `model_providers.${t}`));
      }
      function j(e) {
        return $(e, "auth_provider", (e, t) => {
          const r = `auth_provider.${t}`,
            n = D(e, r);
          return void 0 === n && E(`${r}.command is required`), n;
        });
      }
      function G(e) {
        if (void 0 === e) return;
        C(e) && E("auth must be a table");
        const t = P((0, _.Z)(e, "auth_provider_command"), "auth.auth_provider_command"),
          r = A((0, _.Z)(e, "auth_token_ttl"), "auth.auth_token_ttl");
        if (void 0 !== t) return {
          command: t,
          ...(void 0 === r ? {} : {
            tokenTtlSecs: r
          })
        };
        void 0 !== r && E("auth.auth_token_ttl is set but auth.auth_provider_command is not");
      }
      const z = 'private inference reads a Grok Build config.toml: one [model.<key>] table per model and [models] default = "<key>"';
      function H(e, t, r) {
        let s;
        try {
          s = function (e, t = {}) {
            let r,
              s = {
                s: e,
                p: 0,
                d: t.maxDepth ?? 1e3,
                bi: t.integersAsBigInt ?? !1,
                ld: t.useLegacyDate ?? !0,
                uk: "throw" === t.unsafeKeyBehaviour ? 2 : "drop" === t.unsafeKeyBehaviour ? 1 : 0
              },
              o = Object.create(null),
              i = Object.create(null),
              a = !1,
              c = o,
              u = i;
            for (65279 === e.charCodeAt(0) && s.p++, f(s); s.p < e.length;) {
              if (91 === e.charCodeAt(s.p)) {
                let t = 91 === e.charCodeAt(++s.p);
                r = s.p += +t, a = !1;
                let l = g(s, 93);
                t && (93 !== e.charCodeAt(s.p) && n.x("expected end of table array declaration", s), s.p++);
                let d = y(s, l, o, i, t ? 2 : 1);
                d ? (u = d[2], c = d[1]) : (w(s, d, r), a = !0);
              } else {
                r = s.p;
                let e = y(s, g(s), c, u, 0);
                e || a || w(s, e, r), f(s, !0, !0);
                let t = l(s, void 0);
                e && !a && (e[1][e[0]] = t);
              }
              f(s, !0), s.p < e.length && 10 !== (r = e.charCodeAt(s.p)) && (13 !== r || 10 !== e.charCodeAt(s.p + 1)) && n.x("each key-value declaration must be followed by an end-of-line", s), f(s);
            }
            return o;
          }(e);
        } catch (e) {
          E(`${t} is not valid TOML: ${(0, v.g)(e).split("\n", 1)[0]}`);
        }
        C(s) && E(`${t} must contain a TOML document`);
        const o = (0, _.Z)(s, "models");
        void 0 !== o && C(o) && E(`models must be a [models] table, not a list — ${z}`);
        const i = T((0, _.Z)(s, "model"), `no [model.<key>] tables — ${z}`).map(([e, t]) => (C(t) && E(`model.${e} must be a table`), {
            key: e,
            table: t
          })),
          a = i.map(({
            key: e
          }) => e),
          c = P((0, _.Z)(o, "default"), "models.default");
        void 0 === c || a.includes(c) || E(`models.default = "${c}" is not one of the [model.<key>] tables (${a.join(", ")})`);
        const u = c ?? (1 === a.length ? a[0] : void 0);
        void 0 === u && E(`models.default is required when more than one model is defined — name one of: ${a.join(", ")}`);
        const d = P((0, _.Z)(o, "default_reasoning_effort"), "models.default_reasoning_effort"),
          p = {
            providers: L((0, _.Z)(s, "model_providers")),
            authProviders: j((0, _.Z)(s, "auth_provider")),
            authProviderHelper: G((0, _.Z)(s, "auth")),
            headers: R((0, _.Z)(o, "extra_headers"), "models.extra_headers")
          },
          m = i.map(({
            key: e,
            table: t
          }) => function (e, t, r, n) {
            const s = `model.${e}`,
              o = J((0, _.Z)(t, "vision"), `${s}.vision`),
              i = J((0, _.Z)(t, "supports_backend_search"), `${s}.supports_backend_search`),
              a = N(t, s, r),
              c = {
                ...(void 0 === o ? {} : {
                  vision: o
                }),
                ...(void 0 === i ? {} : {
                  supportsBackendSearch: i
                })
              };
            return {
              id: e,
              providerModelId: P((0, _.Z)(t, "model"), `${s}.model`) ?? e,
              contextWindowTokens: A((0, _.Z)(t, "context_window"), `${s}.context_window`),
              longContextThresholdTokens: A((0, _.Z)(t, "long_context_threshold_tokens"), `${s}.long_context_threshold_tokens`),
              capabilities: 0 === Object.keys(c).length ? void 0 : c,
              reasoning: a,
              maxOutputTokens: A((0, _.Z)(t, "max_completion_tokens"), `${s}.max_completion_tokens`),
              cursorModelId: P((0, _.Z)(t, "cursor_model"), `${s}.cursor_model`),
              supportsAssistantPrefill: J((0, _.Z)(t, "supports_assistant_prefill"), `${s}.supports_assistant_prefill`),
              cacheTtlMs: A((0, _.Z)(t, "cache_ttl_ms"), `${s}.cache_ttl_ms`),
              displayName: P((0, _.Z)(t, "name"), `${s}.name`),
              supportsPersistedReasoning: J((0, _.Z)(t, "supports_persisted_reasoning"), `${s}.supports_persisted_reasoning`),
              endpoint: n
            };
          }(e, t, e === u ? d : void 0, U(e, t, p, r)));
        return {
          models: m,
          defaultModelId: u
        };
      }
      function W(e) {
        const t = void 0 !== e.configFilePath,
          r = S.filter(t => void 0 !== I(e.env[t]));
        if (!t && 0 === r.length) return;
        if (t && r.length > 0 && E(`both a config file (${e.configFilePath}) and shorthand env vars (${r.join(", ")}) are set — ambiguous config; use one source`), !t) return function (e) {
          const t = I(e.CURSOR_PRIVATE_INFERENCE_BASE_URL);
          void 0 === t && E("CURSOR_PRIVATE_INFERENCE_BASE_URL is not set");
          const r = I(e.CURSOR_PRIVATE_INFERENCE_MODEL);
          void 0 === r && E("CURSOR_PRIVATE_INFERENCE_MODEL is not set");
          const n = I(e.CURSOR_PRIVATE_INFERENCE_API_KEY_HELPER),
            s = {
              baseUrl: t,
              apiKey: I(e.CURSOR_PRIVATE_INFERENCE_API_KEY),
              apiKeyHelper: void 0 === n ? void 0 : {
                command: n
              }
            };
          void 0 !== s.apiKey && void 0 !== s.apiKeyHelper && E("both CURSOR_PRIVATE_INFERENCE_API_KEY and CURSOR_PRIVATE_INFERENCE_API_KEY_HELPER are set — ambiguous credential config; set exactly one");
          const o = I(e.CURSOR_PRIVATE_INFERENCE_TOKEN_LIMIT),
            i = void 0 === o ? void 0 : Number(o);
          return void 0 !== i && (!Number.isSafeInteger(i) || i <= 0) && E("CURSOR_PRIVATE_INFERENCE_TOKEN_LIMIT must be a positive integer"), void 0 !== I(e.CURSOR_PRIVATE_INFERENCE_API_SHAPE) && E("CURSOR_PRIVATE_INFERENCE_API_SHAPE is no longer supported — private inference speaks the OpenAI Responses API only"), {
            models: [{
              id: r,
              providerModelId: r,
              contextWindowTokens: i,
              endpoint: s
            }],
            defaultModelId: r
          };
        }(e.env);
        void 0 === e.configFileContent && E(`could not read ${e.configFilePath}`);
        const n = e.configFilePath;
        if (n.toLowerCase().endsWith(".toml")) return H(e.configFileContent, n, e.env);
        n.toLowerCase().endsWith(".json") && E(`${n}: JSON private-inference config is not supported — the config is a Grok Build config.toml; point CURSOR_PRIVATE_INFERENCE_CONFIG at a .toml file`), E(`${n}: CURSOR_PRIVATE_INFERENCE_CONFIG must point at a .toml file`);
      }
      function K(e, t) {
        const r = e.reasoning;
        switch (r?.kind) {
          case "off":
            return;
          case "declared":
            return {
              tiers: r.tiers,
              default: r.defaultTierId
            };
          case "advertised":
          case void 0:
            {
              const n = t?.reasoningEffortValues ?? [],
                s = n[0];
              if (void 0 === s) return void (void 0 !== r && E(`model "${e.id}": reasoning is declared without [[model.${e.id}.reasoning_efforts]] rungs and the gateway's /models advertises no tiers`));
              const o = r?.defaultTierId ?? s;
              return n.includes(o) || E(`model "${e.id}": reasoning_effort "${o}" is not one of the tiers the gateway advertises (${n.join(", ")})`), {
                tiers: n.map(e => ({
                  id: e,
                  value: e
                })),
                default: o
              };
            }
        }
      }
      function V(e, t) {
        if (!1 !== e.capabilities?.supportsBackendSearch) return !0 === t?.extendedCapabilities ? "web_search" : "web_search_preview";
      }
      function Y(e, t) {
        "chat_completions" === t?.advertisedDialect && E(`model "${e.id}": the gateway advertises chat_completions for this model — private inference is Responses-only; the gateway must serve the Responses API`);
        const r = e.contextWindowTokens ?? t?.contextLength;
        void 0 === r && E(`model "${e.id}": context_window is not configured and the gateway's /models advertises no context_length — set context_window (CURSOR_PRIVATE_INFERENCE_TOKEN_LIMIT for the shorthand)`);
        const n = e.longContextThresholdTokens ?? t?.longContextThresholdTokens;
        return void 0 !== e.longContextThresholdTokens && e.longContextThresholdTokens > r && E(`model "${e.id}": long_context_threshold_tokens (${e.longContextThresholdTokens}) exceeds context_window (${r})`), {
          id: e.id,
          providerModelId: e.providerModelId,
          contextWindowTokens: r,
          longContextThresholdTokens: n,
          vision: e.capabilities?.vision ?? t?.supportsVision ?? !1,
          webSearchTool: V(e, t),
          effort: K(e, t),
          maxOutputTokens: e.maxOutputTokens ?? t?.maxOutputTokens,
          cursorModelId: e.cursorModelId,
          supportsAssistantPrefill: e.supportsAssistantPrefill,
          cacheTtlMs: e.cacheTtlMs,
          displayName: e.displayName ?? e.id,
          supportsPersistedReasoning: e.supportsPersistedReasoning ?? !0,
          endpoint: e.endpoint
        };
      }
    }