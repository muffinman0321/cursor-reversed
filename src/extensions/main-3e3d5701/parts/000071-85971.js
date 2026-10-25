85971(e, t, r) {
      "use strict";

      var n = r(36755),
        s = r(39425),
        o = r(80599),
        i = r(52315),
        a = Object.prototype.toString,
        c = Object.prototype.hasOwnProperty,
        l = {
          0: "\\0",
          7: "\\a",
          8: "\\b",
          9: "\\t",
          10: "\\n",
          11: "\\v",
          12: "\\f",
          13: "\\r",
          27: "\\e",
          34: '\\"',
          92: "\\\\",
          133: "\\N",
          160: "\\_",
          8232: "\\L",
          8233: "\\P"
        },
        u = ["y", "Y", "yes", "Yes", "YES", "on", "On", "ON", "n", "N", "no", "No", "NO", "off", "Off", "OFF"];
      function d(e) {
        var t, r, o;
        if (t = e.toString(16).toUpperCase(), e <= 255) r = "x", o = 2;else if (e <= 65535) r = "u", o = 4;else {
          if (!(e <= 4294967295)) throw new s("code point within a string may not be greater than 0xFFFFFFFF");
          r = "U", o = 8;
        }
        return "\\" + r + n.repeat("0", o - t.length) + t;
      }
      function p(e) {
        this.schema = e.schema || o, this.indent = Math.max(1, e.indent || 2), this.noArrayIndent = e.noArrayIndent || !1, this.skipInvalid = e.skipInvalid || !1, this.flowLevel = n.isNothing(e.flowLevel) ? -1 : e.flowLevel, this.styleMap = function (e, t) {
          var r, n, s, o, i, a, l;
          if (null === t) return {};
          for (r = {}, s = 0, o = (n = Object.keys(t)).length; s < o; s += 1) i = n[s], a = String(t[i]), "!!" === i.slice(0, 2) && (i = "tag:yaml.org,2002:" + i.slice(2)), (l = e.compiledTypeMap.fallback[i]) && c.call(l.styleAliases, a) && (a = l.styleAliases[a]), r[i] = a;
          return r;
        }(this.schema, e.styles || null), this.sortKeys = e.sortKeys || !1, this.lineWidth = e.lineWidth || 80, this.noRefs = e.noRefs || !1, this.noCompatMode = e.noCompatMode || !1, this.condenseFlow = e.condenseFlow || !1, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
      }
      function m(e, t) {
        for (var r, s = n.repeat(" ", t), o = 0, i = -1, a = "", c = e.length; o < c;) -1 === (i = e.indexOf("\n", o)) ? (r = e.slice(o), o = c) : (r = e.slice(o, i + 1), o = i + 1), r.length && "\n" !== r && (a += s), a += r;
        return a;
      }
      function h(e, t) {
        return "\n" + n.repeat(" ", e.indent * t);
      }
      function f(e) {
        return 32 === e || 9 === e;
      }
      function g(e) {
        return 32 <= e && e <= 126 || 161 <= e && e <= 55295 && 8232 !== e && 8233 !== e || 57344 <= e && e <= 65533 && 65279 !== e || 65536 <= e && e <= 1114111;
      }
      function y(e, t) {
        return g(e) && 65279 !== e && 44 !== e && 91 !== e && 93 !== e && 123 !== e && 125 !== e && 58 !== e && (35 !== e || t && function (e) {
          return g(e) && !f(e) && 65279 !== e && 13 !== e && 10 !== e;
        }(t));
      }
      function w(e) {
        return /^\n* /.test(e);
      }
      function v(e, t, r, n, s) {
        var o,
          i,
          a,
          c,
          l = !1,
          u = !1,
          d = -1 !== n,
          p = -1,
          m = g(c = e.charCodeAt(0)) && 65279 !== c && !f(c) && 45 !== c && 63 !== c && 58 !== c && 44 !== c && 91 !== c && 93 !== c && 123 !== c && 125 !== c && 35 !== c && 38 !== c && 42 !== c && 33 !== c && 124 !== c && 61 !== c && 62 !== c && 39 !== c && 34 !== c && 37 !== c && 64 !== c && 96 !== c && !f(e.charCodeAt(e.length - 1));
        if (t) for (o = 0; o < e.length; o++) {
          if (!g(i = e.charCodeAt(o))) return 5;
          a = o > 0 ? e.charCodeAt(o - 1) : null, m = m && y(i, a);
        } else {
          for (o = 0; o < e.length; o++) {
            if (10 === (i = e.charCodeAt(o))) l = !0, d && (u = u || o - p - 1 > n && " " !== e[p + 1], p = o);else if (!g(i)) return 5;
            a = o > 0 ? e.charCodeAt(o - 1) : null, m = m && y(i, a);
          }
          u = u || d && o - p - 1 > n && " " !== e[p + 1];
        }
        return l || u ? r > 9 && w(e) ? 5 : u ? 4 : 3 : m && !s(e) ? 1 : 2;
      }
      function _(e, t, r, n) {
        e.dump = function () {
          if (0 === t.length) return "''";
          if (!e.noCompatMode && -1 !== u.indexOf(t)) return "'" + t + "'";
          var o = e.indent * Math.max(1, r),
            i = -1 === e.lineWidth ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - o),
            a = n || e.flowLevel > -1 && r >= e.flowLevel;
          switch (v(t, a, e.indent, i, (function (t) {
            return function (e, t) {
              var r, n;
              for (r = 0, n = e.implicitTypes.length; r < n; r += 1) if (e.implicitTypes[r].resolve(t)) return !0;
              return !1;
            }(e, t);
          }))) {
            case 1:
              return t;
            case 2:
              return "'" + t.replace(/'/g, "''") + "'";
            case 3:
              return "|" + b(t, e.indent) + S(m(t, o));
            case 4:
              return ">" + b(t, e.indent) + S(m(function (e, t) {
                var r,
                  n,
                  s = /(\n+)([^\n]*)/g,
                  o = (a = e.indexOf("\n"), a = -1 !== a ? a : e.length, s.lastIndex = a, k(e.slice(0, a), t)),
                  i = "\n" === e[0] || " " === e[0];
                var a;
                for (; n = s.exec(e);) {
                  var c = n[1],
                    l = n[2];
                  r = " " === l[0], o += c + (i || r || "" === l ? "" : "\n") + k(l, t), i = r;
                }
                return o;
              }(t, i), o));
            case 5:
              return '"' + function (e) {
                for (var t, r, n, s = "", o = 0; o < e.length; o++) (t = e.charCodeAt(o)) >= 55296 && t <= 56319 && (r = e.charCodeAt(o + 1)) >= 56320 && r <= 57343 ? (s += d(1024 * (t - 55296) + r - 56320 + 65536), o++) : s += !(n = l[t]) && g(t) ? e[o] : n || d(t);
                return s;
              }(t) + '"';
            default:
              throw new s("impossible error: invalid scalar style");
          }
        }();
      }
      function b(e, t) {
        var r = w(e) ? String(t) : "",
          n = "\n" === e[e.length - 1];
        return r + (n && ("\n" === e[e.length - 2] || "\n" === e) ? "+" : n ? "" : "-") + "\n";
      }
      function S(e) {
        return "\n" === e[e.length - 1] ? e.slice(0, -1) : e;
      }
      function k(e, t) {
        if ("" === e || " " === e[0]) return e;
        for (var r, n, s = / [^ ]/g, o = 0, i = 0, a = 0, c = ""; r = s.exec(e);) (a = r.index) - o > t && (n = i > o ? i : a, c += "\n" + e.slice(o, n), o = n + 1), i = a;
        return c += "\n", e.length - o > t && i > o ? c += e.slice(o, i) + "\n" + e.slice(i + 1) : c += e.slice(o), c.slice(1);
      }
      function x(e, t, r) {
        var n, o, i, l, u, d;
        for (i = 0, l = (o = r ? e.explicitTypes : e.implicitTypes).length; i < l; i += 1) if (((u = o[i]).instanceOf || u.predicate) && (!u.instanceOf || "object" == typeof t && t instanceof u.instanceOf) && (!u.predicate || u.predicate(t))) {
          if (e.tag = r ? u.tag : "?", u.represent) {
            if (d = e.styleMap[u.tag] || u.defaultStyle, "[object Function]" === a.call(u.represent)) n = u.represent(t, d);else {
              if (!c.call(u.represent, d)) throw new s("!<" + u.tag + '> tag resolver accepts not "' + d + '" style');
              n = u.represent[d](t, d);
            }
            e.dump = n;
          }
          return !0;
        }
        return !1;
      }
      function E(e, t, r, n, o, i) {
        e.tag = null, e.dump = r, x(e, r, !1) || x(e, r, !0);
        var c = a.call(e.dump);
        n && (n = e.flowLevel < 0 || e.flowLevel > t);
        var l,
          u,
          d = "[object Object]" === c || "[object Array]" === c;
        if (d && (u = -1 !== (l = e.duplicates.indexOf(r))), (null !== e.tag && "?" !== e.tag || u || 2 !== e.indent && t > 0) && (o = !1), u && e.usedDuplicates[l]) e.dump = "*ref_" + l;else {
          if (d && u && !e.usedDuplicates[l] && (e.usedDuplicates[l] = !0), "[object Object]" === c) n && 0 !== Object.keys(e.dump).length ? (!function (e, t, r, n) {
            var o,
              i,
              a,
              c,
              l,
              u,
              d = "",
              p = e.tag,
              m = Object.keys(r);
            if (!0 === e.sortKeys) m.sort();else if ("function" == typeof e.sortKeys) m.sort(e.sortKeys);else if (e.sortKeys) throw new s("sortKeys must be a boolean or a function");
            for (o = 0, i = m.length; o < i; o += 1) u = "", n && 0 === o || (u += h(e, t)), c = r[a = m[o]], E(e, t + 1, a, !0, !0, !0) && ((l = null !== e.tag && "?" !== e.tag || e.dump && e.dump.length > 1024) && (e.dump && 10 === e.dump.charCodeAt(0) ? u += "?" : u += "? "), u += e.dump, l && (u += h(e, t)), E(e, t + 1, c, !0, l) && (e.dump && 10 === e.dump.charCodeAt(0) ? u += ":" : u += ": ", d += u += e.dump));
            e.tag = p, e.dump = d || "{}";
          }(e, t, e.dump, o), u && (e.dump = "&ref_" + l + e.dump)) : (!function (e, t, r) {
            var n,
              s,
              o,
              i,
              a,
              c = "",
              l = e.tag,
              u = Object.keys(r);
            for (n = 0, s = u.length; n < s; n += 1) a = "", 0 !== n && (a += ", "), e.condenseFlow && (a += '"'), i = r[o = u[n]], E(e, t, o, !1, !1) && (e.dump.length > 1024 && (a += "? "), a += e.dump + (e.condenseFlow ? '"' : "") + ":" + (e.condenseFlow ? "" : " "), E(e, t, i, !1, !1) && (c += a += e.dump));
            e.tag = l, e.dump = "{" + c + "}";
          }(e, t, e.dump), u && (e.dump = "&ref_" + l + " " + e.dump));else if ("[object Array]" === c) {
            var p = e.noArrayIndent && t > 0 ? t - 1 : t;
            n && 0 !== e.dump.length ? (!function (e, t, r, n) {
              var s,
                o,
                i = "",
                a = e.tag;
              for (s = 0, o = r.length; s < o; s += 1) E(e, t + 1, r[s], !0, !0) && (n && 0 === s || (i += h(e, t)), e.dump && 10 === e.dump.charCodeAt(0) ? i += "-" : i += "- ", i += e.dump);
              e.tag = a, e.dump = i || "[]";
            }(e, p, e.dump, o), u && (e.dump = "&ref_" + l + e.dump)) : (!function (e, t, r) {
              var n,
                s,
                o = "",
                i = e.tag;
              for (n = 0, s = r.length; n < s; n += 1) E(e, t, r[n], !1, !1) && (0 !== n && (o += "," + (e.condenseFlow ? "" : " ")), o += e.dump);
              e.tag = i, e.dump = "[" + o + "]";
            }(e, p, e.dump), u && (e.dump = "&ref_" + l + " " + e.dump));
          } else {
            if ("[object String]" !== c) {
              if (e.skipInvalid) return !1;
              throw new s("unacceptable kind of an object to dump " + c);
            }
            "?" !== e.tag && _(e, e.dump, t, i);
          }
          null !== e.tag && "?" !== e.tag && (e.dump = "!<" + e.tag + "> " + e.dump);
        }
        return !0;
      }
      function I(e, t) {
        var r,
          n,
          s = [],
          o = [];
        for (T(e, s, o), r = 0, n = o.length; r < n; r += 1) t.duplicates.push(s[o[r]]);
        t.usedDuplicates = new Array(n);
      }
      function T(e, t, r) {
        var n, s, o;
        if (null !== e && "object" == typeof e) if (-1 !== (s = t.indexOf(e))) -1 === r.indexOf(s) && r.push(s);else if (t.push(e), Array.isArray(e)) for (s = 0, o = e.length; s < o; s += 1) T(e[s], t, r);else for (s = 0, o = (n = Object.keys(e)).length; s < o; s += 1) T(e[n[s]], t, r);
      }
      function C(e, t) {
        var r = new p(t = t || {});
        return r.noRefs || I(e, r), E(r, 0, e, !0, !0) ? r.dump + "\n" : "";
      }
      e.exports.dump = C, e.exports.safeDump = function (e, t) {
        return C(e, n.extend({
          schema: i
        }, t));
      };
    },
    39425(e) {
      "use strict";

      function t(e, t) {
        Error.call(this), this.name = "YAMLException", this.reason = e, this.mark = t, this.message = (this.reason || "(unknown reason)") + (this.mark ? " " + this.mark.toString() : ""), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
      }
      t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = function (e) {
        var t = this.name + ": ";
        return t += this.reason || "(unknown reason)", !e && this.mark && (t += " " + this.mark.toString()), t;
      }, e.exports = t;
    },
    77509(e, t, r) {
      "use strict";

      var n = r(36755),
        s = r(39425),
        o = r(72519),
        i = r(52315),
        a = r(80599),
        c = Object.prototype.hasOwnProperty,
        l = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
        u = /[\x85\u2028\u2029]/,
        d = /[,\[\]\{\}]/,
        p = /^(?:!|!!|![a-z\-]+!)$/i,
        m = /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;
      function h(e) {
        return Object.prototype.toString.call(e);
      }
      function f(e) {
        return 10 === e || 13 === e;
      }
      function g(e) {
        return 9 === e || 32 === e;
      }
      function y(e) {
        return 9 === e || 32 === e || 10 === e || 13 === e;
      }
      function w(e) {
        return 44 === e || 91 === e || 93 === e || 123 === e || 125 === e;
      }
      function v(e) {
        var t;
        return 48 <= e && e <= 57 ? e - 48 : 97 <= (t = 32 | e) && t <= 102 ? t - 97 + 10 : -1;
      }
      function _(e) {
        return 48 === e ? "\0" : 97 === e ? "" : 98 === e ? "\b" : 116 === e || 9 === e ? "\t" : 110 === e ? "\n" : 118 === e ? "\v" : 102 === e ? "\f" : 114 === e ? "\r" : 101 === e ? "" : 32 === e ? " " : 34 === e ? '"' : 47 === e ? "/" : 92 === e ? "\\" : 78 === e ? "" : 95 === e ? " " : 76 === e ? "\u2028" : 80 === e ? "\u2029" : "";
      }
      function b(e) {
        return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode(55296 + (e - 65536 >> 10), 56320 + (e - 65536 & 1023));
      }
      for (var S = new Array(256), k = new Array(256), x = 0; x < 256; x++) S[x] = _(x) ? 1 : 0, k[x] = _(x);
      function E(e, t) {
        this.input = e, this.filename = t.filename || null, this.schema = t.schema || a, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.documents = [];
      }
      function I(e, t) {
        return new s(t, new o(e.filename, e.input, e.position, e.line, e.position - e.lineStart));
      }
      function T(e, t) {
        throw I(e, t);
      }
      function C(e, t) {
        e.onWarning && e.onWarning.call(null, I(e, t));
      }
      var P = {
        YAML: function (e, t, r) {
          var n, s, o;
          null !== e.version && T(e, "duplication of %YAML directive"), 1 !== r.length && T(e, "YAML directive accepts exactly one argument"), null === (n = /^([0-9]+)\.([0-9]+)$/.exec(r[0])) && T(e, "ill-formed argument of the YAML directive"), s = parseInt(n[1], 10), o = parseInt(n[2], 10), 1 !== s && T(e, "unacceptable YAML version of the document"), e.version = r[0], e.checkLineBreaks = o < 2, 1 !== o && 2 !== o && C(e, "unsupported YAML version of the document");
        },
        TAG: function (e, t, r) {
          var n, s;
          2 !== r.length && T(e, "TAG directive accepts exactly two arguments"), n = r[0], s = r[1], p.test(n) || T(e, "ill-formed tag handle (first argument) of the TAG directive"), c.call(e.tagMap, n) && T(e, 'there is a previously declared suffix for "' + n + '" tag handle'), m.test(s) || T(e, "ill-formed tag prefix (second argument) of the TAG directive"), e.tagMap[n] = s;
        }
      };
      function A(e, t, r, n) {
        var s, o, i, a;
        if (t < r) {
          if (a = e.input.slice(t, r), n) for (s = 0, o = a.length; s < o; s += 1) 9 === (i = a.charCodeAt(s)) || 32 <= i && i <= 1114111 || T(e, "expected valid JSON character");else l.test(a) && T(e, "the stream contains non-printable characters");
          e.result += a;
        }
      }
      function R(e, t, r, s) {
        var o, i, a, l;
        for (n.isObject(r) || T(e, "cannot merge mappings; the provided source object is unacceptable"), a = 0, l = (o = Object.keys(r)).length; a < l; a += 1) i = o[a], c.call(t, i) || (t[i] = r[i], s[i] = !0);
      }
      function M(e, t, r, n, s, o, i, a) {
        var l, u;
        if (Array.isArray(s)) for (l = 0, u = (s = Array.prototype.slice.call(s)).length; l < u; l += 1) Array.isArray(s[l]) && T(e, "nested arrays are not supported inside keys"), "object" == typeof s && "[object Object]" === h(s[l]) && (s[l] = "[object Object]");
        if ("object" == typeof s && "[object Object]" === h(s) && (s = "[object Object]"), s = String(s), null === t && (t = {}), "tag:yaml.org,2002:merge" === n) {
          if (Array.isArray(o)) for (l = 0, u = o.length; l < u; l += 1) R(e, t, o[l], r);else R(e, t, o, r);
        } else e.json || c.call(r, s) || !c.call(t, s) || (e.line = i || e.line, e.position = a || e.position, T(e, "duplicated mapping key")), t[s] = o, delete r[s];
        return t;
      }
      function J(e) {
        var t;
        10 === (t = e.input.charCodeAt(e.position)) ? e.position++ : 13 === t ? (e.position++, 10 === e.input.charCodeAt(e.position) && e.position++) : T(e, "a line break is expected"), e.line += 1, e.lineStart = e.position;
      }
      function O(e, t, r) {
        for (var n = 0, s = e.input.charCodeAt(e.position); 0 !== s;) {
          for (; g(s);) s = e.input.charCodeAt(++e.position);
          if (t && 35 === s) do {
            s = e.input.charCodeAt(++e.position);
          } while (10 !== s && 13 !== s && 0 !== s);
          if (!f(s)) break;
          for (J(e), s = e.input.charCodeAt(e.position), n++, e.lineIndent = 0; 32 === s;) e.lineIndent++, s = e.input.charCodeAt(++e.position);
        }
        return -1 !== r && 0 !== n && e.lineIndent < r && C(e, "deficient indentation"), n;
      }
      function B(e) {
        var t,
          r = e.position;
        return !(45 !== (t = e.input.charCodeAt(r)) && 46 !== t || t !== e.input.charCodeAt(r + 1) || t !== e.input.charCodeAt(r + 2) || (r += 3, 0 !== (t = e.input.charCodeAt(r)) && !y(t)));
      }
      function D(e, t) {
        1 === t ? e.result += " " : t > 1 && (e.result += n.repeat("\n", t - 1));
      }
      function q(e, t) {
        var r,
          n,
          s = e.tag,
          o = e.anchor,
          i = [],
          a = !1;
        for (null !== e.anchor && (e.anchorMap[e.anchor] = i), n = e.input.charCodeAt(e.position); 0 !== n && 45 === n && y(e.input.charCodeAt(e.position + 1));) if (a = !0, e.position++, O(e, !0, -1) && e.lineIndent <= t) i.push(null), n = e.input.charCodeAt(e.position);else if (r = e.line, U(e, t, 3, !1, !0), i.push(e.result), O(e, !0, -1), n = e.input.charCodeAt(e.position), (e.line === r || e.lineIndent > t) && 0 !== n) T(e, "bad indentation of a sequence entry");else if (e.lineIndent < t) break;
        return !!a && (e.tag = s, e.anchor = o, e.kind = "sequence", e.result = i, !0);
      }
      function N(e) {
        var t,
          r,
          n,
          s,
          o = !1,
          i = !1;
        if (33 !== (s = e.input.charCodeAt(e.position))) return !1;
        if (null !== e.tag && T(e, "duplication of a tag property"), 60 === (s = e.input.charCodeAt(++e.position)) ? (o = !0, s = e.input.charCodeAt(++e.position)) : 33 === s ? (i = !0, r = "!!", s = e.input.charCodeAt(++e.position)) : r = "!", t = e.position, o) {
          do {
            s = e.input.charCodeAt(++e.position);
          } while (0 !== s && 62 !== s);
          e.position < e.length ? (n = e.input.slice(t, e.position), s = e.input.charCodeAt(++e.position)) : T(e, "unexpected end of the stream within a verbatim tag");
        } else {
          for (; 0 !== s && !y(s);) 33 === s && (i ? T(e, "tag suffix cannot contain exclamation marks") : (r = e.input.slice(t - 1, e.position + 1), p.test(r) || T(e, "named tag handle cannot contain such characters"), i = !0, t = e.position + 1)), s = e.input.charCodeAt(++e.position);
          n = e.input.slice(t, e.position), d.test(n) && T(e, "tag suffix cannot contain flow indicator characters");
        }
        return n && !m.test(n) && T(e, "tag name cannot contain such characters: " + n), o ? e.tag = n : c.call(e.tagMap, r) ? e.tag = e.tagMap[r] + n : "!" === r ? e.tag = "!" + n : "!!" === r ? e.tag = "tag:yaml.org,2002:" + n : T(e, 'undeclared tag handle "' + r + '"'), !0;
      }
      function F(e) {
        var t, r;
        if (38 !== (r = e.input.charCodeAt(e.position))) return !1;
        for (null !== e.anchor && T(e, "duplication of an anchor property"), r = e.input.charCodeAt(++e.position), t = e.position; 0 !== r && !y(r) && !w(r);) r = e.input.charCodeAt(++e.position);
        return e.position === t && T(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(t, e.position), !0;
      }
      function U(e, t, r, s, o) {
        var i,
          a,
          l,
          u,
          d,
          p,
          m,
          h,
          _ = 1,
          x = !1,
          E = !1;
        if (null !== e.listener && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null, i = a = l = 4 === r || 3 === r, s && O(e, !0, -1) && (x = !0, e.lineIndent > t ? _ = 1 : e.lineIndent === t ? _ = 0 : e.lineIndent < t && (_ = -1)), 1 === _) for (; N(e) || F(e);) O(e, !0, -1) ? (x = !0, l = i, e.lineIndent > t ? _ = 1 : e.lineIndent === t ? _ = 0 : e.lineIndent < t && (_ = -1)) : l = !1;
        if (l && (l = x || o), 1 !== _ && 4 !== r || (m = 1 === r || 2 === r ? t : t + 1, h = e.position - e.lineStart, 1 === _ ? l && (q(e, h) || function (e, t, r) {
          var n,
            s,
            o,
            i,
            a,
            c = e.tag,
            l = e.anchor,
            u = {},
            d = {},
            p = null,
            m = null,
            h = null,
            f = !1,
            w = !1;
          for (null !== e.anchor && (e.anchorMap[e.anchor] = u), a = e.input.charCodeAt(e.position); 0 !== a;) {
            if (n = e.input.charCodeAt(e.position + 1), o = e.line, i = e.position, 63 !== a && 58 !== a || !y(n)) {
              if (!U(e, r, 2, !1, !0)) break;
              if (e.line === o) {
                for (a = e.input.charCodeAt(e.position); g(a);) a = e.input.charCodeAt(++e.position);
                if (58 === a) y(a = e.input.charCodeAt(++e.position)) || T(e, "a whitespace character is expected after the key-value separator within a block mapping"), f && (M(e, u, d, p, m, null), p = m = h = null), w = !0, f = !1, s = !1, p = e.tag, m = e.result;else {
                  if (!w) return e.tag = c, e.anchor = l, !0;
                  T(e, "can not read an implicit mapping pair; a colon is missed");
                }
              } else {
                if (!w) return e.tag = c, e.anchor = l, !0;
                T(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
              }
            } else 63 === a ? (f && (M(e, u, d, p, m, null), p = m = h = null), w = !0, f = !0, s = !0) : f ? (f = !1, s = !0) : T(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, a = n;
            if ((e.line === o || e.lineIndent > t) && (U(e, t, 4, !0, s) && (f ? m = e.result : h = e.result), f || (M(e, u, d, p, m, h, o, i), p = m = h = null), O(e, !0, -1), a = e.input.charCodeAt(e.position)), e.lineIndent > t && 0 !== a) T(e, "bad indentation of a mapping entry");else if (e.lineIndent < t) break;
          }
          return f && M(e, u, d, p, m, null), w && (e.tag = c, e.anchor = l, e.kind = "mapping", e.result = u), w;
        }(e, h, m)) || function (e, t) {
          var r,
            n,
            s,
            o,
            i,
            a,
            c,
            l,
            u,
            d,
            p = !0,
            m = e.tag,
            h = e.anchor,
            f = {};
          if (91 === (d = e.input.charCodeAt(e.position))) s = 93, a = !1, n = [];else {
            if (123 !== d) return !1;
            s = 125, a = !0, n = {};
          }
          for (null !== e.anchor && (e.anchorMap[e.anchor] = n), d = e.input.charCodeAt(++e.position); 0 !== d;) {
            if (O(e, !0, t), (d = e.input.charCodeAt(e.position)) === s) return e.position++, e.tag = m, e.anchor = h, e.kind = a ? "mapping" : "sequence", e.result = n, !0;
            p || T(e, "missed comma between flow collection entries"), u = null, o = i = !1, 63 === d && y(e.input.charCodeAt(e.position + 1)) && (o = i = !0, e.position++, O(e, !0, t)), r = e.line, U(e, t, 1, !1, !0), l = e.tag, c = e.result, O(e, !0, t), d = e.input.charCodeAt(e.position), !i && e.line !== r || 58 !== d || (o = !0, d = e.input.charCodeAt(++e.position), O(e, !0, t), U(e, t, 1, !1, !0), u = e.result), a ? M(e, n, f, l, c, u) : o ? n.push(M(e, null, f, l, c, u)) : n.push(c), O(e, !0, t), 44 === (d = e.input.charCodeAt(e.position)) ? (p = !0, d = e.input.charCodeAt(++e.position)) : p = !1;
          }
          T(e, "unexpected end of the stream within a flow collection");
        }(e, m) ? E = !0 : (a && function (e, t) {
          var r,
            s,
            o,
            i,
            a,
            c = 1,
            l = !1,
            u = !1,
            d = t,
            p = 0,
            m = !1;
          if (124 === (i = e.input.charCodeAt(e.position))) s = !1;else {
            if (62 !== i) return !1;
            s = !0;
          }
          for (e.kind = "scalar", e.result = ""; 0 !== i;) if (43 === (i = e.input.charCodeAt(++e.position)) || 45 === i) 1 === c ? c = 43 === i ? 3 : 2 : T(e, "repeat of a chomping mode identifier");else {
            if (!((o = 48 <= (a = i) && a <= 57 ? a - 48 : -1) >= 0)) break;
            0 === o ? T(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : u ? T(e, "repeat of an indentation width identifier") : (d = t + o - 1, u = !0);
          }
          if (g(i)) {
            do {
              i = e.input.charCodeAt(++e.position);
            } while (g(i));
            if (35 === i) do {
              i = e.input.charCodeAt(++e.position);
            } while (!f(i) && 0 !== i);
          }
          for (; 0 !== i;) {
            for (J(e), e.lineIndent = 0, i = e.input.charCodeAt(e.position); (!u || e.lineIndent < d) && 32 === i;) e.lineIndent++, i = e.input.charCodeAt(++e.position);
            if (!u && e.lineIndent > d && (d = e.lineIndent), f(i)) p++;else {
              if (e.lineIndent < d) {
                3 === c ? e.result += n.repeat("\n", l ? 1 + p : p) : 1 === c && l && (e.result += "\n");
                break;
              }
              for (s ? g(i) ? (m = !0, e.result += n.repeat("\n", l ? 1 + p : p)) : m ? (m = !1, e.result += n.repeat("\n", p + 1)) : 0 === p ? l && (e.result += " ") : e.result += n.repeat("\n", p) : e.result += n.repeat("\n", l ? 1 + p : p), l = !0, u = !0, p = 0, r = e.position; !f(i) && 0 !== i;) i = e.input.charCodeAt(++e.position);
              A(e, r, e.position, !1);
            }
          }
          return !0;
        }(e, m) || function (e, t) {
          var r, n, s;
          if (39 !== (r = e.input.charCodeAt(e.position))) return !1;
          for (e.kind = "scalar", e.result = "", e.position++, n = s = e.position; 0 !== (r = e.input.charCodeAt(e.position));) if (39 === r) {
            if (A(e, n, e.position, !0), 39 !== (r = e.input.charCodeAt(++e.position))) return !0;
            n = e.position, e.position++, s = e.position;
          } else f(r) ? (A(e, n, s, !0), D(e, O(e, !1, t)), n = s = e.position) : e.position === e.lineStart && B(e) ? T(e, "unexpected end of the document within a single quoted scalar") : (e.position++, s = e.position);
          T(e, "unexpected end of the stream within a single quoted scalar");
        }(e, m) || function (e, t) {
          var r, n, s, o, i, a, c;
          if (34 !== (a = e.input.charCodeAt(e.position))) return !1;
          for (e.kind = "scalar", e.result = "", e.position++, r = n = e.position; 0 !== (a = e.input.charCodeAt(e.position));) {
            if (34 === a) return A(e, r, e.position, !0), e.position++, !0;
            if (92 === a) {
              if (A(e, r, e.position, !0), f(a = e.input.charCodeAt(++e.position))) O(e, !1, t);else if (a < 256 && S[a]) e.result += k[a], e.position++;else if ((i = 120 === (c = a) ? 2 : 117 === c ? 4 : 85 === c ? 8 : 0) > 0) {
                for (s = i, o = 0; s > 0; s--) (i = v(a = e.input.charCodeAt(++e.position))) >= 0 ? o = (o << 4) + i : T(e, "expected hexadecimal character");
                e.result += b(o), e.position++;
              } else T(e, "unknown escape sequence");
              r = n = e.position;
            } else f(a) ? (A(e, r, n, !0), D(e, O(e, !1, t)), r = n = e.position) : e.position === e.lineStart && B(e) ? T(e, "unexpected end of the document within a double quoted scalar") : (e.position++, n = e.position);
          }
          T(e, "unexpected end of the stream within a double quoted scalar");
        }(e, m) ? E = !0 : !function (e) {
          var t, r, n;
          if (42 !== (n = e.input.charCodeAt(e.position))) return !1;
          for (n = e.input.charCodeAt(++e.position), t = e.position; 0 !== n && !y(n) && !w(n);) n = e.input.charCodeAt(++e.position);
          return e.position === t && T(e, "name of an alias node must contain at least one character"), r = e.input.slice(t, e.position), c.call(e.anchorMap, r) || T(e, 'unidentified alias "' + r + '"'), e.result = e.anchorMap[r], O(e, !0, -1), !0;
        }(e) ? function (e, t, r) {
          var n,
            s,
            o,
            i,
            a,
            c,
            l,
            u,
            d = e.kind,
            p = e.result;
          if (y(u = e.input.charCodeAt(e.position)) || w(u) || 35 === u || 38 === u || 42 === u || 33 === u || 124 === u || 62 === u || 39 === u || 34 === u || 37 === u || 64 === u || 96 === u) return !1;
          if ((63 === u || 45 === u) && (y(n = e.input.charCodeAt(e.position + 1)) || r && w(n))) return !1;
          for (e.kind = "scalar", e.result = "", s = o = e.position, i = !1; 0 !== u;) {
            if (58 === u) {
              if (y(n = e.input.charCodeAt(e.position + 1)) || r && w(n)) break;
            } else if (35 === u) {
              if (y(e.input.charCodeAt(e.position - 1))) break;
            } else {
              if (e.position === e.lineStart && B(e) || r && w(u)) break;
              if (f(u)) {
                if (a = e.line, c = e.lineStart, l = e.lineIndent, O(e, !1, -1), e.lineIndent >= t) {
                  i = !0, u = e.input.charCodeAt(e.position);
                  continue;
                }
                e.position = o, e.line = a, e.lineStart = c, e.lineIndent = l;
                break;
              }
            }
            i && (A(e, s, o, !1), D(e, e.line - a), s = o = e.position, i = !1), g(u) || (o = e.position + 1), u = e.input.charCodeAt(++e.position);
          }
          return A(e, s, o, !1), !!e.result || (e.kind = d, e.result = p, !1);
        }(e, m, 1 === r) && (E = !0, null === e.tag && (e.tag = "?")) : (E = !0, null === e.tag && null === e.anchor || T(e, "alias node should not have any properties")), null !== e.anchor && (e.anchorMap[e.anchor] = e.result)) : 0 === _ && (E = l && q(e, h))), null !== e.tag && "!" !== e.tag) if ("?" === e.tag) {
          for (null !== e.result && "scalar" !== e.kind && T(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"'), u = 0, d = e.implicitTypes.length; u < d; u += 1) if ((p = e.implicitTypes[u]).resolve(e.result)) {
            e.result = p.construct(e.result), e.tag = p.tag, null !== e.anchor && (e.anchorMap[e.anchor] = e.result);
            break;
          }
        } else c.call(e.typeMap[e.kind || "fallback"], e.tag) ? (p = e.typeMap[e.kind || "fallback"][e.tag], null !== e.result && p.kind !== e.kind && T(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + p.kind + '", not "' + e.kind + '"'), p.resolve(e.result) ? (e.result = p.construct(e.result), null !== e.anchor && (e.anchorMap[e.anchor] = e.result)) : T(e, "cannot resolve a node with !<" + e.tag + "> explicit tag")) : T(e, "unknown tag !<" + e.tag + ">");
        return null !== e.listener && e.listener("close", e), null !== e.tag || null !== e.anchor || E;
      }
      function L(e) {
        var t,
          r,
          n,
          s,
          o = e.position,
          i = !1;
        for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = {}, e.anchorMap = {}; 0 !== (s = e.input.charCodeAt(e.position)) && (O(e, !0, -1), s = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || 37 !== s));) {
          for (i = !0, s = e.input.charCodeAt(++e.position), t = e.position; 0 !== s && !y(s);) s = e.input.charCodeAt(++e.position);
          for (n = [], (r = e.input.slice(t, e.position)).length < 1 && T(e, "directive name must not be less than one character in length"); 0 !== s;) {
            for (; g(s);) s = e.input.charCodeAt(++e.position);
            if (35 === s) {
              do {
                s = e.input.charCodeAt(++e.position);
              } while (0 !== s && !f(s));
              break;
            }
            if (f(s)) break;
            for (t = e.position; 0 !== s && !y(s);) s = e.input.charCodeAt(++e.position);
            n.push(e.input.slice(t, e.position));
          }
          0 !== s && J(e), c.call(P, r) ? P[r](e, r, n) : C(e, 'unknown document directive "' + r + '"');
        }
        O(e, !0, -1), 0 === e.lineIndent && 45 === e.input.charCodeAt(e.position) && 45 === e.input.charCodeAt(e.position + 1) && 45 === e.input.charCodeAt(e.position + 2) ? (e.position += 3, O(e, !0, -1)) : i && T(e, "directives end mark is expected"), U(e, e.lineIndent - 1, 4, !1, !0), O(e, !0, -1), e.checkLineBreaks && u.test(e.input.slice(o, e.position)) && C(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && B(e) ? 46 === e.input.charCodeAt(e.position) && (e.position += 3, O(e, !0, -1)) : e.position < e.length - 1 && T(e, "end of the stream or a document separator is expected");
      }
      function $(e, t) {
        t = t || {}, 0 !== (e = String(e)).length && (10 !== e.charCodeAt(e.length - 1) && 13 !== e.charCodeAt(e.length - 1) && (e += "\n"), 65279 === e.charCodeAt(0) && (e = e.slice(1)));
        var r = new E(e, t),
          n = e.indexOf("\0");
        for (-1 !== n && (r.position = n, T(r, "null byte is not allowed in input")), r.input += "\0"; 32 === r.input.charCodeAt(r.position);) r.lineIndent += 1, r.position += 1;
        for (; r.position < r.length - 1;) L(r);
        return r.documents;
      }
      function j(e, t, r) {
        null !== t && "object" == typeof t && void 0 === r && (r = t, t = null);
        var n = $(e, r);
        if ("function" != typeof t) return n;
        for (var s = 0, o = n.length; s < o; s += 1) t(n[s]);
      }
      function G(e, t) {
        var r = $(e, t);
        if (0 !== r.length) {
          if (1 === r.length) return r[0];
          throw new s("expected a single document in the stream, but found more");
        }
      }
      e.exports.loadAll = j, e.exports.load = G, e.exports.safeLoadAll = function (e, t, r) {
        return "object" == typeof t && null !== t && void 0 === r && (r = t, t = null), j(e, t, n.extend({
          schema: i
        }, r));
      }, e.exports.safeLoad = function (e, t) {
        return G(e, n.extend({
          schema: i
        }, t));
      };
    }