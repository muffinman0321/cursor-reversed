function pce() {
        if (Ule) return Lle;
        Ule = 1;
        const e = Zle(),
          t = Object.prototype.hasOwnProperty,
          r = Object.prototype.toString;
        return Lle = new e("tag:yaml.org,2002:omap", {
          kind: "sequence",
          resolve: function (e) {
            if (null === e) return !0;
            const n = {},
              o = e;
            for (let e = 0, s = o.length; e < s; e += 1) {
              const s = o[e];
              let i,
                a = !1;
              if ("[object Object]" !== r.call(s)) return !1;
              for (i in s) if (t.call(s, i)) {
                if (a) return !1;
                a = !0;
              }
              if (!a) return !1;
              if (t.call(n, i)) return !1;
              Object.defineProperty(n, i, {
                value: !0
              });
            }
            return !0;
          },
          construct: function (e) {
            return null !== e ? e : [];
          }
        }), Lle;
      }
      function hce() {
        if ($le) return Ble;
        $le = 1;
        const e = Zle(),
          t = Object.prototype.toString;
        return Ble = new e("tag:yaml.org,2002:pairs", {
          kind: "sequence",
          resolve: function (e) {
            if (null === e) return !0;
            const r = e,
              n = new Array(r.length);
            for (let e = 0, o = r.length; e < o; e += 1) {
              const o = r[e];
              if ("[object Object]" !== t.call(o)) return !1;
              const s = Object.keys(o);
              if (1 !== s.length) return !1;
              n[e] = [s[0], o[s[0]]];
            }
            return !0;
          },
          construct: function (e) {
            if (null === e) return [];
            const t = e,
              r = new Array(t.length);
            for (let e = 0, n = t.length; e < n; e += 1) {
              const n = t[e],
                o = Object.keys(n);
              r[e] = [o[0], n[o[0]]];
            }
            return r;
          }
        }), Ble;
      }
      function mce() {
        if (jle) return qle;
        jle = 1;
        const e = Zle(),
          t = Object.prototype.hasOwnProperty;
        return qle = new e("tag:yaml.org,2002:set", {
          kind: "mapping",
          resolve: function (e) {
            if (null === e) return !0;
            const r = e;
            for (const e in r) if (t.call(r, e) && null !== r[e]) return !1;
            return !0;
          },
          construct: function (e) {
            return null !== e ? e : {};
          }
        }), qle;
      }
      function fce() {
        return zle ? Jle : (zle = 1, Jle = lce().extend({
          implicit: [cce(), uce()],
          explicit: [dce(), pce(), hce(), mce()]
        }));
      }
      function gce() {
        if (Hle) return Gle;
        Hle = 1;
        const e = Vle(),
          t = Kle(),
          r = function () {
            if (ile) return sle;
            ile = 1;
            const e = Vle();
            function t(e, t, r, n, o) {
              let s = "",
                i = "";
              const a = Math.floor(o / 2) - 1;
              return n - t > a && (s = " ... ", t = n - a + s.length), r - n > a && (i = " ...", r = n + a - i.length), {
                str: s + e.slice(t, r).replace(/\t/g, "→") + i,
                pos: n - t + s.length
              };
            }
            function r(t, r) {
              return e.repeat(" ", r - t.length) + t;
            }
            return sle = function (n, o) {
              if (o = Object.create(o || null), !n.buffer) return null;
              o.maxLength || (o.maxLength = 79), "number" != typeof o.indent && (o.indent = 1), "number" != typeof o.linesBefore && (o.linesBefore = 3), "number" != typeof o.linesAfter && (o.linesAfter = 2);
              const s = /\r?\n|\r|\0/g,
                i = [0],
                a = [];
              let l,
                c = -1;
              for (; l = s.exec(n.buffer);) a.push(l.index), i.push(l.index + l[0].length), n.position <= l.index && c < 0 && (c = i.length - 2);
              c < 0 && (c = i.length - 1);
              let u = "";
              const d = Math.min(n.line + o.linesAfter, a.length).toString().length,
                p = o.maxLength - (o.indent + d + 3);
              for (let s = 1; s <= o.linesBefore && !(c - s < 0); s++) {
                const l = t(n.buffer, i[c - s], a[c - s], n.position - (i[c] - i[c - s]), p);
                u = e.repeat(" ", o.indent) + r((n.line - s + 1).toString(), d) + " | " + l.str + "\n" + u;
              }
              const h = t(n.buffer, i[c], a[c], n.position, p);
              u += e.repeat(" ", o.indent) + r((n.line + 1).toString(), d) + " | " + h.str + "\n", u += e.repeat("-", o.indent + d + 3 + h.pos) + "^\n";
              for (let s = 1; s <= o.linesAfter && !(c + s >= a.length); s++) {
                const l = t(n.buffer, i[c + s], a[c + s], n.position - (i[c] - i[c + s]), p);
                u += e.repeat(" ", o.indent) + r((n.line + s + 1).toString(), d) + " | " + l.str + "\n";
              }
              return u.replace(/\n$/, "");
            }, sle;
          }(),
          n = fce(),
          o = Object.prototype.hasOwnProperty,
          s = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
          i = /[\x85\u2028\u2029]/,
          a = /[,\[\]{}]/,
          l = /^(?:!|!!|![0-9A-Za-z-]+!)$/,
          c = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
        function u(e) {
          return Object.prototype.toString.call(e);
        }
        function d(e) {
          return 10 === e || 13 === e;
        }
        function p(e) {
          return 9 === e || 32 === e;
        }
        function h(e) {
          return 9 === e || 32 === e || 10 === e || 13 === e;
        }
        function m(e) {
          return 44 === e || 91 === e || 93 === e || 123 === e || 125 === e;
        }
        function f(e) {
          if (e >= 48 && e <= 57) return e - 48;
          const t = 32 | e;
          return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
        }
        function g(e) {
          switch (e) {
            case 48:
              return "\0";
            case 97:
              return "";
            case 98:
              return "\b";
            case 116:
            case 9:
              return "\t";
            case 110:
              return "\n";
            case 118:
              return "\v";
            case 102:
              return "\f";
            case 114:
              return "\r";
            case 101:
              return "";
            case 32:
              return " ";
            case 34:
              return '"';
            case 47:
              return "/";
            case 92:
              return "\\";
            case 78:
              return "";
            case 95:
              return " ";
            case 76:
              return "\u2028";
            case 80:
              return "\u2029";
            default:
              return "";
          }
        }
        function y(e) {
          return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode(55296 + (e - 65536 >> 10), 56320 + (e - 65536 & 1023));
        }
        function v(e, t, r) {
          "__proto__" === t ? Object.defineProperty(e, t, {
            configurable: !0,
            enumerable: !0,
            writable: !0,
            value: r
          }) : e[t] = r;
        }
        const w = new Array(256),
          b = new Array(256);
        for (let e = 0; e < 256; e++) w[e] = g(e) ? 1 : 0, b[e] = g(e);
        function _(e, t) {
          this.input = e, this.filename = t.filename || null, this.schema = t.schema || n, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.maxDepth = "number" == typeof t.maxDepth ? t.maxDepth : 100, this.maxTotalMergeKeys = "number" == typeof t.maxTotalMergeKeys ? t.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
        }
        function S(e, n) {
          const o = {
            name: e.filename,
            buffer: e.input.slice(0, -1),
            position: e.position,
            line: e.line,
            column: e.position - e.lineStart
          };
          return o.snippet = r(o), new t(n, o);
        }
        function x(e, t) {
          throw S(e, t);
        }
        function k(e, t) {
          e.onWarning && e.onWarning.call(null, S(e, t));
        }
        function T(e, t, r) {
          const n = e.anchorMapTransactions;
          if (0 !== n.length) {
            const r = n[n.length - 1];
            o.call(r, t) || (r[t] = {
              existed: o.call(e.anchorMap, t),
              value: e.anchorMap[t]
            });
          }
          e.anchorMap[t] = r;
        }
        function E(e) {
          return {
            position: e.position,
            line: e.line,
            lineStart: e.lineStart,
            lineIndent: e.lineIndent,
            firstTabInLine: e.firstTabInLine,
            tag: e.tag,
            anchor: e.anchor,
            kind: e.kind,
            result: e.result
          };
        }
        function C(e, t) {
          e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.tag = t.tag, e.anchor = t.anchor, e.kind = t.kind, e.result = t.result;
        }
        const I = {
          YAML: function (e, t, r) {
            null !== e.version && x(e, "duplication of %YAML directive"), 1 !== r.length && x(e, "YAML directive accepts exactly one argument");
            const n = /^([0-9]+)\.([0-9]+)$/.exec(r[0]);
            null === n && x(e, "ill-formed argument of the YAML directive");
            const o = parseInt(n[1], 10),
              s = parseInt(n[2], 10);
            1 !== o && x(e, "unacceptable YAML version of the document"), e.version = r[0], e.checkLineBreaks = s < 2, 1 !== s && 2 !== s && k(e, "unsupported YAML version of the document");
          },
          TAG: function (e, t, r) {
            let n;
            2 !== r.length && x(e, "TAG directive accepts exactly two arguments");
            const s = r[0];
            n = r[1], l.test(s) || x(e, "ill-formed tag handle (first argument) of the TAG directive"), o.call(e.tagMap, s) && x(e, 'there is a previously declared suffix for "' + s + '" tag handle'), c.test(n) || x(e, "ill-formed tag prefix (second argument) of the TAG directive");
            try {
              n = decodeURIComponent(n);
            } catch (t) {
              x(e, "tag prefix is malformed: " + n);
            }
            e.tagMap[s] = n;
          }
        };
        function A(e, t, r, n) {
          if (t < r) {
            const o = e.input.slice(t, r);
            if (n) for (let t = 0, r = o.length; t < r; t += 1) {
              const r = o.charCodeAt(t);
              9 === r || r >= 32 && r <= 1114111 || x(e, "expected valid JSON character");
            } else s.test(o) && x(e, "the stream contains non-printable characters");
            e.result += o;
          }
        }
        function P(t, r, n, s) {
          e.isObject(n) || x(t, "cannot merge mappings; the provided source object is unacceptable");
          const i = Object.keys(n);
          for (let e = 0, a = i.length; e < a; e += 1) {
            const a = i[e];
            -1 !== t.maxTotalMergeKeys && ++t.totalMergeKeys > t.maxTotalMergeKeys && x(t, "merge keys exceeded maxTotalMergeKeys (" + t.maxTotalMergeKeys + ")"), o.call(r, a) || (v(r, a, n[a]), s[a] = !0);
          }
        }
        function M(e, t, r, n, s, i, a, l, c) {
          if (Array.isArray(s)) for (let t = 0, r = (s = Array.prototype.slice.call(s)).length; t < r; t += 1) Array.isArray(s[t]) && x(e, "nested arrays are not supported inside keys"), "object" == typeof s && "[object Object]" === u(s[t]) && (s[t] = "[object Object]");
          if ("object" == typeof s && "[object Object]" === u(s) && (s = "[object Object]"), s = String(s), null === t && (t = {}), "tag:yaml.org,2002:merge" === n) {
            if (Array.isArray(i)) for (let n = 0, o = i.length; n < o; n += 1) P(e, t, i[n], r);else P(e, t, i, r);
          } else e.json || o.call(r, s) || !o.call(t, s) || (e.line = a || e.line, e.lineStart = l || e.lineStart, e.position = c || e.position, x(e, "duplicated mapping key")), v(t, s, i), delete r[s];
          return t;
        }
        function R(e) {
          const t = e.input.charCodeAt(e.position);
          10 === t ? e.position++ : 13 === t ? (e.position++, 10 === e.input.charCodeAt(e.position) && e.position++) : x(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
        }
        function O(e, t, r) {
          let n = 0,
            o = e.input.charCodeAt(e.position);
          for (; 0 !== o;) {
            for (; p(o);) 9 === o && -1 === e.firstTabInLine && (e.firstTabInLine = e.position), o = e.input.charCodeAt(++e.position);
            if (t && 35 === o) do {
              o = e.input.charCodeAt(++e.position);
            } while (10 !== o && 13 !== o && 0 !== o);
            if (!d(o)) break;
            for (R(e), o = e.input.charCodeAt(e.position), n++, e.lineIndent = 0; 32 === o;) e.lineIndent++, o = e.input.charCodeAt(++e.position);
          }
          return -1 !== r && 0 !== n && e.lineIndent < r && k(e, "deficient indentation"), n;
        }
        function D(e) {
          let t = e.position,
            r = e.input.charCodeAt(t);
          return !(45 !== r && 46 !== r || r !== e.input.charCodeAt(t + 1) || r !== e.input.charCodeAt(t + 2) || (t += 3, r = e.input.charCodeAt(t), 0 !== r && !h(r)));
        }
        function N(t, r) {
          1 === r ? t.result += " " : r > 1 && (t.result += e.repeat("\n", r - 1));
        }
        function F(e, t) {
          const r = e.tag,
            n = e.anchor,
            o = [];
          let s = !1;
          if (-1 !== e.firstTabInLine) return !1;
          null !== e.anchor && T(e, e.anchor, o);
          let i = e.input.charCodeAt(e.position);
          for (; 0 !== i && (-1 !== e.firstTabInLine && (e.position = e.firstTabInLine, x(e, "tab characters must not be used in indentation")), 45 === i);) {
            if (!h(e.input.charCodeAt(e.position + 1))) break;
            if (s = !0, e.position++, O(e, !0, -1) && e.lineIndent <= t) {
              o.push(null), i = e.input.charCodeAt(e.position);
              continue;
            }
            const r = e.line;
            if (q(e, t, 3, !1, !0), o.push(e.result), O(e, !0, -1), i = e.input.charCodeAt(e.position), (e.line === r || e.lineIndent > t) && 0 !== i) x(e, "bad indentation of a sequence entry");else if (e.lineIndent < t) break;
          }
          return !!s && (e.tag = r, e.anchor = n, e.kind = "sequence", e.result = o, !0);
        }
        function L(e, t, r) {
          let n, o, s, i;
          const a = e.tag,
            l = e.anchor,
            c = {},
            u = Object.create(null);
          let d = null,
            m = null,
            f = null,
            g = !1,
            y = !1;
          if (-1 !== e.firstTabInLine) return !1;
          null !== e.anchor && T(e, e.anchor, c);
          let v = e.input.charCodeAt(e.position);
          for (; 0 !== v;) {
            g || -1 === e.firstTabInLine || (e.position = e.firstTabInLine, x(e, "tab characters must not be used in indentation"));
            const w = e.input.charCodeAt(e.position + 1),
              b = e.line;
            if (63 !== v && 58 !== v || !h(w)) {
              if (o = e.line, s = e.lineStart, i = e.position, !q(e, r, 2, !1, !0)) break;
              if (e.line === b) {
                for (v = e.input.charCodeAt(e.position); p(v);) v = e.input.charCodeAt(++e.position);
                if (58 === v) v = e.input.charCodeAt(++e.position), h(v) || x(e, "a whitespace character is expected after the key-value separator within a block mapping"), g && (M(e, c, u, d, m, null, o, s, i), d = m = f = null), y = !0, g = !1, n = !1, d = e.tag, m = e.result;else {
                  if (!y) return e.tag = a, e.anchor = l, !0;
                  x(e, "can not read an implicit mapping pair; a colon is missed");
                }
              } else {
                if (!y) return e.tag = a, e.anchor = l, !0;
                x(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
              }
            } else 63 === v ? (g && (M(e, c, u, d, m, null, o, s, i), d = m = f = null), y = !0, g = !0, n = !0) : g ? (g = !1, n = !0) : x(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, v = w;
            if ((e.line === b || e.lineIndent > t) && (g && (o = e.line, s = e.lineStart, i = e.position), q(e, t, 4, !0, n) && (g ? m = e.result : f = e.result), g || (M(e, c, u, d, m, f, o, s, i), d = m = f = null), O(e, !0, -1), v = e.input.charCodeAt(e.position)), (e.line === b || e.lineIndent > t) && 0 !== v) x(e, "bad indentation of a mapping entry");else if (e.lineIndent < t) break;
          }
          return g && M(e, c, u, d, m, null, o, s, i), y && (e.tag = a, e.anchor = l, e.kind = "mapping", e.result = c), y;
        }
        function U(e) {
          let t,
            r,
            n = !1,
            s = !1,
            i = e.input.charCodeAt(e.position);
          if (33 !== i) return !1;
          null !== e.tag && x(e, "duplication of a tag property"), i = e.input.charCodeAt(++e.position), 60 === i ? (n = !0, i = e.input.charCodeAt(++e.position)) : 33 === i ? (s = !0, t = "!!", i = e.input.charCodeAt(++e.position)) : t = "!";
          let u = e.position;
          if (n) {
            do {
              i = e.input.charCodeAt(++e.position);
            } while (0 !== i && 62 !== i);
            e.position < e.length ? (r = e.input.slice(u, e.position), i = e.input.charCodeAt(++e.position)) : x(e, "unexpected end of the stream within a verbatim tag");
          } else {
            for (; 0 !== i && !h(i);) 33 === i && (s ? x(e, "tag suffix cannot contain exclamation marks") : (t = e.input.slice(u - 1, e.position + 1), l.test(t) || x(e, "named tag handle cannot contain such characters"), s = !0, u = e.position + 1)), i = e.input.charCodeAt(++e.position);
            r = e.input.slice(u, e.position), a.test(r) && x(e, "tag suffix cannot contain flow indicator characters");
          }
          r && !c.test(r) && x(e, "tag name cannot contain such characters: " + r);
          try {
            r = decodeURIComponent(r);
          } catch (t) {
            x(e, "tag name is malformed: " + r);
          }
          return n ? e.tag = r : o.call(e.tagMap, t) ? e.tag = e.tagMap[t] + r : "!" === t ? e.tag = "!" + r : "!!" === t ? e.tag = "tag:yaml.org,2002:" + r : x(e, 'undeclared tag handle "' + t + '"'), !0;
        }
        function B(e) {
          let t = e.input.charCodeAt(e.position);
          if (38 !== t) return !1;
          null !== e.anchor && x(e, "duplication of an anchor property"), t = e.input.charCodeAt(++e.position);
          const r = e.position;
          for (; 0 !== t && !h(t) && !m(t);) t = e.input.charCodeAt(++e.position);
          return e.position === r && x(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(r, e.position), !0;
        }
        function $(e, t, r, n) {
          const s = E(e);
          return function (e) {
            e.anchorMapTransactions.push(Object.create(null));
          }(e), C(e, t), e.tag = null, e.anchor = null, e.kind = null, e.result = null, L(e, r, n) && "mapping" === e.kind ? (function (e) {
            const t = e.anchorMapTransactions.pop(),
              r = e.anchorMapTransactions;
            if (0 === r.length) return;
            const n = r[r.length - 1],
              s = Object.keys(t);
            for (let e = 0, r = s.length; e < r; e += 1) {
              const r = s[e];
              o.call(n, r) || (n[r] = t[r]);
            }
          }(e), !0) : (function (e) {
            const t = e.anchorMapTransactions.pop(),
              r = Object.keys(t);
            for (let n = r.length - 1; n >= 0; n -= 1) {
              const o = t[r[n]];
              o.existed ? e.anchorMap[r[n]] = o.value : delete e.anchorMap[r[n]];
            }
          }(e), C(e, s), !1);
        }
        function q(t, r, n, s, i) {
          let a,
            l,
            c,
            u,
            g,
            v = 1,
            _ = !1,
            S = !1,
            k = null;
          t.depth >= t.maxDepth && x(t, "nesting exceeded maxDepth (" + t.maxDepth + ")"), t.depth += 1, null !== t.listener && t.listener("open", t), t.tag = null, t.anchor = null, t.kind = null, t.result = null;
          const C = a = l = 4 === n || 3 === n;
          if (s && O(t, !0, -1) && (_ = !0, t.lineIndent > r ? v = 1 : t.lineIndent === r ? v = 0 : t.lineIndent < r && (v = -1)), 1 === v) for (;;) {
            const e = t.input.charCodeAt(t.position),
              n = E(t);
            if (_ && (33 === e && null !== t.tag || 38 === e && null !== t.anchor)) break;
            if (!U(t) && !B(t)) break;
            null === k && (k = n), O(t, !0, -1) ? (_ = !0, l = C, t.lineIndent > r ? v = 1 : t.lineIndent === r ? v = 0 : t.lineIndent < r && (v = -1)) : l = !1;
          }
          if (l && (l = _ || i), 1 === v || 4 === n) if (u = 1 === n || 2 === n ? r : r + 1, g = t.position - t.lineStart, 1 === v) {
            if (l && (F(t, g) || L(t, g, u)) || function (e, t) {
              let r,
                n,
                o,
                s = !0;
              const i = e.tag;
              let a;
              const l = e.anchor;
              let c, u, d, p;
              const m = Object.create(null);
              let f,
                g,
                y,
                v = e.input.charCodeAt(e.position);
              if (91 === v) c = 93, p = !1, a = [];else {
                if (123 !== v) return !1;
                c = 125, p = !0, a = {};
              }
              for (null !== e.anchor && T(e, e.anchor, a), v = e.input.charCodeAt(++e.position); 0 !== v;) {
                if (O(e, !0, t), v = e.input.charCodeAt(e.position), v === c) return e.position++, e.tag = i, e.anchor = l, e.kind = p ? "mapping" : "sequence", e.result = a, !0;
                s ? 44 === v && x(e, "expected the node content, but found ','") : x(e, "missed comma between flow collection entries"), g = f = y = null, u = d = !1, 63 === v && h(e.input.charCodeAt(e.position + 1)) && (u = d = !0, e.position++, O(e, !0, t)), r = e.line, n = e.lineStart, o = e.position, q(e, t, 1, !1, !0), g = e.tag, f = e.result, O(e, !0, t), v = e.input.charCodeAt(e.position), !d && e.line !== r || 58 !== v || (u = !0, v = e.input.charCodeAt(++e.position), O(e, !0, t), q(e, t, 1, !1, !0), y = e.result), p ? M(e, a, m, g, f, y, r, n, o) : u ? a.push(M(e, null, m, g, f, y, r, n, o)) : a.push(f), O(e, !0, t), v = e.input.charCodeAt(e.position), 44 === v ? (s = !0, v = e.input.charCodeAt(++e.position)) : s = !1;
              }
              x(e, "unexpected end of the stream within a flow collection");
            }(t, u)) S = !0;else {
              const r = t.input.charCodeAt(t.position);
              null !== k && C && !l && 124 !== r && 62 !== r && $(t, k, k.position - k.lineStart, u) || a && function (t, r) {
                let n,
                  o,
                  s = 1,
                  i = !1,
                  a = !1,
                  l = r,
                  c = 0,
                  u = !1,
                  h = t.input.charCodeAt(t.position);
                if (124 === h) n = !1;else {
                  if (62 !== h) return !1;
                  n = !0;
                }
                for (t.kind = "scalar", t.result = ""; 0 !== h;) if (h = t.input.charCodeAt(++t.position), 43 === h || 45 === h) 1 === s ? s = 43 === h ? 3 : 2 : x(t, "repeat of a chomping mode identifier");else {
                  if (!((o = (m = h) >= 48 && m <= 57 ? m - 48 : -1) >= 0)) break;
                  0 === o ? x(t, "bad explicit indentation width of a block scalar; it cannot be less than one") : a ? x(t, "repeat of an indentation width identifier") : (l = r + o - 1, a = !0);
                }
                var m;
                if (p(h)) {
                  do {
                    h = t.input.charCodeAt(++t.position);
                  } while (p(h));
                  if (35 === h) do {
                    h = t.input.charCodeAt(++t.position);
                  } while (!d(h) && 0 !== h);
                }
                for (; 0 !== h;) {
                  for (R(t), t.lineIndent = 0, h = t.input.charCodeAt(t.position); (!a || t.lineIndent < l) && 32 === h;) t.lineIndent++, h = t.input.charCodeAt(++t.position);
                  if (!a && t.lineIndent > l && (l = t.lineIndent), d(h)) {
                    c++;
                    continue;
                  }
                  if (a || 0 !== l || x(t, "missing indentation for block scalar"), t.lineIndent < l) {
                    3 === s ? t.result += e.repeat("\n", i ? 1 + c : c) : 1 === s && i && (t.result += "\n");
                    break;
                  }
                  n ? p(h) ? (u = !0, t.result += e.repeat("\n", i ? 1 + c : c)) : u ? (u = !1, t.result += e.repeat("\n", c + 1)) : 0 === c ? i && (t.result += " ") : t.result += e.repeat("\n", c) : t.result += e.repeat("\n", i ? 1 + c : c), i = !0, a = !0, c = 0;
                  const r = t.position;
                  for (; !d(h) && 0 !== h;) h = t.input.charCodeAt(++t.position);
                  A(t, r, t.position, !1);
                }
                return !0;
              }(t, u) || function (e, t) {
                let r,
                  n,
                  o = e.input.charCodeAt(e.position);
                if (39 !== o) return !1;
                for (e.kind = "scalar", e.result = "", e.position++, r = n = e.position; 0 !== (o = e.input.charCodeAt(e.position));) if (39 === o) {
                  if (A(e, r, e.position, !0), o = e.input.charCodeAt(++e.position), 39 !== o) return !0;
                  r = e.position, e.position++, n = e.position;
                } else d(o) ? (A(e, r, n, !0), N(e, O(e, !1, t)), r = n = e.position) : e.position === e.lineStart && D(e) ? x(e, "unexpected end of the document within a single quoted scalar") : (e.position++, p(o) || (n = e.position));
                x(e, "unexpected end of the stream within a single quoted scalar");
              }(t, u) || function (e, t) {
                let r,
                  n,
                  o,
                  s = e.input.charCodeAt(e.position);
                if (34 !== s) return !1;
                for (e.kind = "scalar", e.result = "", e.position++, r = n = e.position; 0 !== (s = e.input.charCodeAt(e.position));) {
                  if (34 === s) return A(e, r, e.position, !0), e.position++, !0;
                  if (92 === s) {
                    if (A(e, r, e.position, !0), s = e.input.charCodeAt(++e.position), d(s)) O(e, !1, t);else if (s < 256 && w[s]) e.result += b[s], e.position++;else if ((o = 120 === (i = s) ? 2 : 117 === i ? 4 : 85 === i ? 8 : 0) > 0) {
                      let t = o,
                        r = 0;
                      for (; t > 0; t--) s = e.input.charCodeAt(++e.position), (o = f(s)) >= 0 ? r = (r << 4) + o : x(e, "expected hexadecimal character");
                      e.result += y(r), e.position++;
                    } else x(e, "unknown escape sequence");
                    r = n = e.position;
                  } else d(s) ? (A(e, r, n, !0), N(e, O(e, !1, t)), r = n = e.position) : e.position === e.lineStart && D(e) ? x(e, "unexpected end of the document within a double quoted scalar") : (e.position++, p(s) || (n = e.position));
                }
                var i;
                x(e, "unexpected end of the stream within a double quoted scalar");
              }(t, u) ? S = !0 : !function (e) {
                let t = e.input.charCodeAt(e.position);
                if (42 !== t) return !1;
                t = e.input.charCodeAt(++e.position);
                const r = e.position;
                for (; 0 !== t && !h(t) && !m(t);) t = e.input.charCodeAt(++e.position);
                e.position === r && x(e, "name of an alias node must contain at least one character");
                const n = e.input.slice(r, e.position);
                return o.call(e.anchorMap, n) || x(e, 'unidentified alias "' + n + '"'), e.result = e.anchorMap[n], O(e, !0, -1), !0;
              }(t) ? function (e, t, r) {
                let n, o, s, i, a, l;
                const c = e.kind,
                  u = e.result;
                let f = e.input.charCodeAt(e.position);
                if (h(f) || m(f) || 35 === f || 38 === f || 42 === f || 33 === f || 124 === f || 62 === f || 39 === f || 34 === f || 37 === f || 64 === f || 96 === f) return !1;
                if (63 === f || 45 === f) {
                  const t = e.input.charCodeAt(e.position + 1);
                  if (h(t) || r && m(t)) return !1;
                }
                for (e.kind = "scalar", e.result = "", n = o = e.position, s = !1; 0 !== f;) {
                  if (58 === f) {
                    const t = e.input.charCodeAt(e.position + 1);
                    if (h(t) || r && m(t)) break;
                  } else if (35 === f) {
                    if (h(e.input.charCodeAt(e.position - 1))) break;
                  } else {
                    if (e.position === e.lineStart && D(e) || r && m(f)) break;
                    if (d(f)) {
                      if (i = e.line, a = e.lineStart, l = e.lineIndent, O(e, !1, -1), e.lineIndent >= t) {
                        s = !0, f = e.input.charCodeAt(e.position);
                        continue;
                      }
                      e.position = o, e.line = i, e.lineStart = a, e.lineIndent = l;
                      break;
                    }
                  }
                  s && (A(e, n, o, !1), N(e, e.line - i), n = o = e.position, s = !1), p(f) || (o = e.position + 1), f = e.input.charCodeAt(++e.position);
                }
                return A(e, n, o, !1), !!e.result || (e.kind = c, e.result = u, !1);
              }(t, u, 1 === n) && (S = !0, null === t.tag && (t.tag = "?")) : (S = !0, null === t.tag && null === t.anchor || x(t, "alias node should not have any properties")), null !== t.anchor && T(t, t.anchor, t.result);
            }
          } else 0 === v && (S = l && F(t, g));
          if (null === t.tag) null !== t.anchor && T(t, t.anchor, t.result);else if ("?" === t.tag) {
            null !== t.result && "scalar" !== t.kind && x(t, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + t.kind + '"');
            for (let e = 0, r = t.implicitTypes.length; e < r; e += 1) if (c = t.implicitTypes[e], c.resolve(t.result)) {
              t.result = c.construct(t.result), t.tag = c.tag, null !== t.anchor && T(t, t.anchor, t.result);
              break;
            }
          } else if ("!" !== t.tag) {
            if (o.call(t.typeMap[t.kind || "fallback"], t.tag)) c = t.typeMap[t.kind || "fallback"][t.tag];else {
              c = null;
              const e = t.typeMap.multi[t.kind || "fallback"];
              for (let r = 0, n = e.length; r < n; r += 1) if (t.tag.slice(0, e[r].tag.length) === e[r].tag) {
                c = e[r];
                break;
              }
            }
            c || x(t, "unknown tag !<" + t.tag + ">"), null !== t.result && c.kind !== t.kind && x(t, "unacceptable node kind for !<" + t.tag + '> tag; it should be "' + c.kind + '", not "' + t.kind + '"'), c.resolve(t.result, t.tag) ? (t.result = c.construct(t.result, t.tag), null !== t.anchor && T(t, t.anchor, t.result)) : x(t, "cannot resolve a node with !<" + t.tag + "> explicit tag");
          }
          return null !== t.listener && t.listener("close", t), t.depth -= 1, null !== t.tag || null !== t.anchor || S;
        }
        function j(e) {
          const t = e.position;
          let r,
            n = !1;
          for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = Object.create(null), e.anchorMap = Object.create(null); 0 !== (r = e.input.charCodeAt(e.position)) && (O(e, !0, -1), r = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || 37 !== r));) {
            n = !0, r = e.input.charCodeAt(++e.position);
            let t = e.position;
            for (; 0 !== r && !h(r);) r = e.input.charCodeAt(++e.position);
            const s = e.input.slice(t, e.position),
              i = [];
            for (s.length < 1 && x(e, "directive name must not be less than one character in length"); 0 !== r;) {
              for (; p(r);) r = e.input.charCodeAt(++e.position);
              if (35 === r) {
                do {
                  r = e.input.charCodeAt(++e.position);
                } while (0 !== r && !d(r));
                break;
              }
              if (d(r)) break;
              for (t = e.position; 0 !== r && !h(r);) r = e.input.charCodeAt(++e.position);
              i.push(e.input.slice(t, e.position));
            }
            0 !== r && R(e), o.call(I, s) ? I[s](e, s, i) : k(e, 'unknown document directive "' + s + '"');
          }
          O(e, !0, -1), 0 === e.lineIndent && 45 === e.input.charCodeAt(e.position) && 45 === e.input.charCodeAt(e.position + 1) && 45 === e.input.charCodeAt(e.position + 2) ? (e.position += 3, O(e, !0, -1)) : n && x(e, "directives end mark is expected"), q(e, e.lineIndent - 1, 4, !1, !0), O(e, !0, -1), e.checkLineBreaks && i.test(e.input.slice(t, e.position)) && k(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && D(e) ? 46 === e.input.charCodeAt(e.position) && (e.position += 3, O(e, !0, -1)) : e.position < e.length - 1 && x(e, "end of the stream or a document separator is expected");
        }
        function J(e, t) {
          t = t || {}, 0 !== (e = String(e)).length && (10 !== e.charCodeAt(e.length - 1) && 13 !== e.charCodeAt(e.length - 1) && (e += "\n"), 65279 === e.charCodeAt(0) && (e = e.slice(1)));
          const r = new _(e, t),
            n = e.indexOf("\0");
          for (-1 !== n && (r.position = n, x(r, "null byte is not allowed in input")), r.input += "\0"; 32 === r.input.charCodeAt(r.position);) r.lineIndent += 1, r.position += 1;
          for (; r.position < r.length - 1;) j(r);
          return r.documents;
        }
        return Gle.loadAll = function (e, t, r) {
          null !== t && "object" == typeof t && void 0 === r && (r = t, t = null);
          const n = J(e, r);
          if ("function" != typeof t) return n;
          for (let e = 0, r = n.length; e < r; e += 1) t(n[e]);
        }, Gle.load = function (e, r) {
          const n = J(e, r);
          if (0 !== n.length) {
            if (1 === n.length) return n[0];
            throw new t("expected a single document in the stream, but found more");
          }
        }, Gle;
      }
      var yce,
        vce,
        wce = {};