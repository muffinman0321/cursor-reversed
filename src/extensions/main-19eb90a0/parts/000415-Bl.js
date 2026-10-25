function Bl() {
        if (cl) return ul;
        cl = 1;
        const e = pl(),
          t = ml(),
          r = function () {
            if (kc) return Sc;
            kc = 1;
            const e = pl();
            function t(e, t, r, n, s) {
              let o = "",
                i = "";
              const a = Math.floor(s / 2) - 1;
              return n - t > a && (o = " ... ", t = n - a + o.length), r - n > a && (i = " ...", r = n + a - i.length), {
                str: o + e.slice(t, r).replace(/\t/g, "→") + i,
                pos: n - t + o.length
              };
            }
            function r(t, r) {
              return e.repeat(" ", r - t.length) + t;
            }
            return Sc = function (n, s) {
              if (s = Object.create(s || null), !n.buffer) return null;
              s.maxLength || (s.maxLength = 79), "number" != typeof s.indent && (s.indent = 1), "number" != typeof s.linesBefore && (s.linesBefore = 3), "number" != typeof s.linesAfter && (s.linesAfter = 2);
              const o = /\r?\n|\r|\0/g,
                i = [0],
                a = [];
              let c,
                l = -1;
              for (; c = o.exec(n.buffer);) a.push(c.index), i.push(c.index + c[0].length), n.position <= c.index && l < 0 && (l = i.length - 2);
              l < 0 && (l = i.length - 1);
              let u = "";
              const d = Math.min(n.line + s.linesAfter, a.length).toString().length,
                p = s.maxLength - (s.indent + d + 3);
              for (let o = 1; o <= s.linesBefore && !(l - o < 0); o++) {
                const c = t(n.buffer, i[l - o], a[l - o], n.position - (i[l] - i[l - o]), p);
                u = e.repeat(" ", s.indent) + r((n.line - o + 1).toString(), d) + " | " + c.str + "\n" + u;
              }
              const m = t(n.buffer, i[l], a[l], n.position, p);
              u += e.repeat(" ", s.indent) + r((n.line + 1).toString(), d) + " | " + m.str + "\n", u += e.repeat("-", s.indent + d + 3 + m.pos) + "^\n";
              for (let o = 1; o <= s.linesAfter && !(l + o >= a.length); o++) {
                const c = t(n.buffer, i[l + o], a[l + o], n.position - (i[l] - i[l + o]), p);
                u += e.repeat(" ", s.indent) + r((n.line + o + 1).toString(), d) + " | " + c.str + "\n";
              }
              return u.replace(/\n$/, "");
            }, Sc;
          }(),
          n = Rl(),
          s = Object.prototype.hasOwnProperty,
          o = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
          i = /[\x85\u2028\u2029]/,
          a = /[,\[\]{}]/,
          c = /^(?:!|!!|![0-9A-Za-z-]+!)$/,
          l = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
        function u(e) {
          return Object.prototype.toString.call(e);
        }
        function d(e) {
          return 10 === e || 13 === e;
        }
        function p(e) {
          return 9 === e || 32 === e;
        }
        function m(e) {
          return 9 === e || 32 === e || 10 === e || 13 === e;
        }
        function h(e) {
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
        function w(e, t, r) {
          "__proto__" === t ? Object.defineProperty(e, t, {
            configurable: !0,
            enumerable: !0,
            writable: !0,
            value: r
          }) : e[t] = r;
        }
        const v = new Array(256),
          _ = new Array(256);
        for (let e = 0; e < 256; e++) v[e] = g(e) ? 1 : 0, _[e] = g(e);
        function b(e, t) {
          this.input = e, this.filename = t.filename || null, this.schema = t.schema || n, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.maxDepth = "number" == typeof t.maxDepth ? t.maxDepth : 100, this.maxTotalMergeKeys = "number" == typeof t.maxTotalMergeKeys ? t.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
        }
        function S(e, n) {
          const s = {
            name: e.filename,
            buffer: e.input.slice(0, -1),
            position: e.position,
            line: e.line,
            column: e.position - e.lineStart
          };
          return s.snippet = r(s), new t(n, s);
        }
        function k(e, t) {
          throw S(e, t);
        }
        function I(e, t) {
          e.onWarning && e.onWarning.call(null, S(e, t));
        }
        function x(e, t, r) {
          const n = e.anchorMapTransactions;
          if (0 !== n.length) {
            const r = n[n.length - 1];
            s.call(r, t) || (r[t] = {
              existed: s.call(e.anchorMap, t),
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
        const T = {
          YAML: function (e, t, r) {
            null !== e.version && k(e, "duplication of %YAML directive"), 1 !== r.length && k(e, "YAML directive accepts exactly one argument");
            const n = /^([0-9]+)\.([0-9]+)$/.exec(r[0]);
            null === n && k(e, "ill-formed argument of the YAML directive");
            const s = parseInt(n[1], 10),
              o = parseInt(n[2], 10);
            1 !== s && k(e, "unacceptable YAML version of the document"), e.version = r[0], e.checkLineBreaks = o < 2, 1 !== o && 2 !== o && I(e, "unsupported YAML version of the document");
          },
          TAG: function (e, t, r) {
            let n;
            2 !== r.length && k(e, "TAG directive accepts exactly two arguments");
            const o = r[0];
            n = r[1], c.test(o) || k(e, "ill-formed tag handle (first argument) of the TAG directive"), s.call(e.tagMap, o) && k(e, 'there is a previously declared suffix for "' + o + '" tag handle'), l.test(n) || k(e, "ill-formed tag prefix (second argument) of the TAG directive");
            try {
              n = decodeURIComponent(n);
            } catch (t) {
              k(e, "tag prefix is malformed: " + n);
            }
            e.tagMap[o] = n;
          }
        };
        function P(e, t, r, n) {
          if (t < r) {
            const s = e.input.slice(t, r);
            if (n) for (let t = 0, r = s.length; t < r; t += 1) {
              const r = s.charCodeAt(t);
              9 === r || r >= 32 && r <= 1114111 || k(e, "expected valid JSON character");
            } else o.test(s) && k(e, "the stream contains non-printable characters");
            e.result += s;
          }
        }
        function A(t, r, n, o) {
          e.isObject(n) || k(t, "cannot merge mappings; the provided source object is unacceptable");
          const i = Object.keys(n);
          for (let e = 0, a = i.length; e < a; e += 1) {
            const a = i[e];
            -1 !== t.maxTotalMergeKeys && ++t.totalMergeKeys > t.maxTotalMergeKeys && k(t, "merge keys exceeded maxTotalMergeKeys (" + t.maxTotalMergeKeys + ")"), s.call(r, a) || (w(r, a, n[a]), o[a] = !0);
          }
        }
        function J(e, t, r, n, o, i, a, c, l) {
          if (Array.isArray(o)) for (let t = 0, r = (o = Array.prototype.slice.call(o)).length; t < r; t += 1) Array.isArray(o[t]) && k(e, "nested arrays are not supported inside keys"), "object" == typeof o && "[object Object]" === u(o[t]) && (o[t] = "[object Object]");
          if ("object" == typeof o && "[object Object]" === u(o) && (o = "[object Object]"), o = String(o), null === t && (t = {}), "tag:yaml.org,2002:merge" === n) {
            if (Array.isArray(i)) for (let n = 0, s = i.length; n < s; n += 1) A(e, t, i[n], r);else A(e, t, i, r);
          } else e.json || s.call(r, o) || !s.call(t, o) || (e.line = a || e.line, e.lineStart = c || e.lineStart, e.position = l || e.position, k(e, "duplicated mapping key")), w(t, o, i), delete r[o];
          return t;
        }
        function R(e) {
          const t = e.input.charCodeAt(e.position);
          10 === t ? e.position++ : 13 === t ? (e.position++, 10 === e.input.charCodeAt(e.position) && e.position++) : k(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
        }
        function B(e, t, r) {
          let n = 0,
            s = e.input.charCodeAt(e.position);
          for (; 0 !== s;) {
            for (; p(s);) 9 === s && -1 === e.firstTabInLine && (e.firstTabInLine = e.position), s = e.input.charCodeAt(++e.position);
            if (t && 35 === s) do {
              s = e.input.charCodeAt(++e.position);
            } while (10 !== s && 13 !== s && 0 !== s);
            if (!d(s)) break;
            for (R(e), s = e.input.charCodeAt(e.position), n++, e.lineIndent = 0; 32 === s;) e.lineIndent++, s = e.input.charCodeAt(++e.position);
          }
          return -1 !== r && 0 !== n && e.lineIndent < r && I(e, "deficient indentation"), n;
        }
        function M(e) {
          let t = e.position,
            r = e.input.charCodeAt(t);
          return !(45 !== r && 46 !== r || r !== e.input.charCodeAt(t + 1) || r !== e.input.charCodeAt(t + 2) || (t += 3, r = e.input.charCodeAt(t), 0 !== r && !m(r)));
        }
        function q(t, r) {
          1 === r ? t.result += " " : r > 1 && (t.result += e.repeat("\n", r - 1));
        }
        function O(e, t) {
          const r = e.tag,
            n = e.anchor,
            s = [];
          let o = !1;
          if (-1 !== e.firstTabInLine) return !1;
          null !== e.anchor && x(e, e.anchor, s);
          let i = e.input.charCodeAt(e.position);
          for (; 0 !== i && (-1 !== e.firstTabInLine && (e.position = e.firstTabInLine, k(e, "tab characters must not be used in indentation")), 45 === i);) {
            if (!m(e.input.charCodeAt(e.position + 1))) break;
            if (o = !0, e.position++, B(e, !0, -1) && e.lineIndent <= t) {
              s.push(null), i = e.input.charCodeAt(e.position);
              continue;
            }
            const r = e.line;
            if ($(e, t, 3, !1, !0), s.push(e.result), B(e, !0, -1), i = e.input.charCodeAt(e.position), (e.line === r || e.lineIndent > t) && 0 !== i) k(e, "bad indentation of a sequence entry");else if (e.lineIndent < t) break;
          }
          return !!o && (e.tag = r, e.anchor = n, e.kind = "sequence", e.result = s, !0);
        }
        function D(e, t, r) {
          let n, s, o, i;
          const a = e.tag,
            c = e.anchor,
            l = {},
            u = Object.create(null);
          let d = null,
            h = null,
            f = null,
            g = !1,
            y = !1;
          if (-1 !== e.firstTabInLine) return !1;
          null !== e.anchor && x(e, e.anchor, l);
          let w = e.input.charCodeAt(e.position);
          for (; 0 !== w;) {
            g || -1 === e.firstTabInLine || (e.position = e.firstTabInLine, k(e, "tab characters must not be used in indentation"));
            const v = e.input.charCodeAt(e.position + 1),
              _ = e.line;
            if (63 !== w && 58 !== w || !m(v)) {
              if (s = e.line, o = e.lineStart, i = e.position, !$(e, r, 2, !1, !0)) break;
              if (e.line === _) {
                for (w = e.input.charCodeAt(e.position); p(w);) w = e.input.charCodeAt(++e.position);
                if (58 === w) w = e.input.charCodeAt(++e.position), m(w) || k(e, "a whitespace character is expected after the key-value separator within a block mapping"), g && (J(e, l, u, d, h, null, s, o, i), d = h = f = null), y = !0, g = !1, n = !1, d = e.tag, h = e.result;else {
                  if (!y) return e.tag = a, e.anchor = c, !0;
                  k(e, "can not read an implicit mapping pair; a colon is missed");
                }
              } else {
                if (!y) return e.tag = a, e.anchor = c, !0;
                k(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
              }
            } else 63 === w ? (g && (J(e, l, u, d, h, null, s, o, i), d = h = f = null), y = !0, g = !0, n = !0) : g ? (g = !1, n = !0) : k(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, w = v;
            if ((e.line === _ || e.lineIndent > t) && (g && (s = e.line, o = e.lineStart, i = e.position), $(e, t, 4, !0, n) && (g ? h = e.result : f = e.result), g || (J(e, l, u, d, h, f, s, o, i), d = h = f = null), B(e, !0, -1), w = e.input.charCodeAt(e.position)), (e.line === _ || e.lineIndent > t) && 0 !== w) k(e, "bad indentation of a mapping entry");else if (e.lineIndent < t) break;
          }
          return g && J(e, l, u, d, h, null, s, o, i), y && (e.tag = a, e.anchor = c, e.kind = "mapping", e.result = l), y;
        }
        function N(e) {
          let t,
            r,
            n = !1,
            o = !1,
            i = e.input.charCodeAt(e.position);
          if (33 !== i) return !1;
          null !== e.tag && k(e, "duplication of a tag property"), i = e.input.charCodeAt(++e.position), 60 === i ? (n = !0, i = e.input.charCodeAt(++e.position)) : 33 === i ? (o = !0, t = "!!", i = e.input.charCodeAt(++e.position)) : t = "!";
          let u = e.position;
          if (n) {
            do {
              i = e.input.charCodeAt(++e.position);
            } while (0 !== i && 62 !== i);
            e.position < e.length ? (r = e.input.slice(u, e.position), i = e.input.charCodeAt(++e.position)) : k(e, "unexpected end of the stream within a verbatim tag");
          } else {
            for (; 0 !== i && !m(i);) 33 === i && (o ? k(e, "tag suffix cannot contain exclamation marks") : (t = e.input.slice(u - 1, e.position + 1), c.test(t) || k(e, "named tag handle cannot contain such characters"), o = !0, u = e.position + 1)), i = e.input.charCodeAt(++e.position);
            r = e.input.slice(u, e.position), a.test(r) && k(e, "tag suffix cannot contain flow indicator characters");
          }
          r && !l.test(r) && k(e, "tag name cannot contain such characters: " + r);
          try {
            r = decodeURIComponent(r);
          } catch (t) {
            k(e, "tag name is malformed: " + r);
          }
          return n ? e.tag = r : s.call(e.tagMap, t) ? e.tag = e.tagMap[t] + r : "!" === t ? e.tag = "!" + r : "!!" === t ? e.tag = "tag:yaml.org,2002:" + r : k(e, 'undeclared tag handle "' + t + '"'), !0;
        }
        function U(e) {
          let t = e.input.charCodeAt(e.position);
          if (38 !== t) return !1;
          null !== e.anchor && k(e, "duplication of an anchor property"), t = e.input.charCodeAt(++e.position);
          const r = e.position;
          for (; 0 !== t && !m(t) && !h(t);) t = e.input.charCodeAt(++e.position);
          return e.position === r && k(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(r, e.position), !0;
        }
        function F(e, t, r, n) {
          const o = E(e);
          return function (e) {
            e.anchorMapTransactions.push(Object.create(null));
          }(e), C(e, t), e.tag = null, e.anchor = null, e.kind = null, e.result = null, D(e, r, n) && "mapping" === e.kind ? (function (e) {
            const t = e.anchorMapTransactions.pop(),
              r = e.anchorMapTransactions;
            if (0 === r.length) return;
            const n = r[r.length - 1],
              o = Object.keys(t);
            for (let e = 0, r = o.length; e < r; e += 1) {
              const r = o[e];
              s.call(n, r) || (n[r] = t[r]);
            }
          }(e), !0) : (function (e) {
            const t = e.anchorMapTransactions.pop(),
              r = Object.keys(t);
            for (let n = r.length - 1; n >= 0; n -= 1) {
              const s = t[r[n]];
              s.existed ? e.anchorMap[r[n]] = s.value : delete e.anchorMap[r[n]];
            }
          }(e), C(e, o), !1);
        }
        function $(t, r, n, o, i) {
          let a,
            c,
            l,
            u,
            g,
            w = 1,
            b = !1,
            S = !1,
            I = null;
          t.depth >= t.maxDepth && k(t, "nesting exceeded maxDepth (" + t.maxDepth + ")"), t.depth += 1, null !== t.listener && t.listener("open", t), t.tag = null, t.anchor = null, t.kind = null, t.result = null;
          const C = a = c = 4 === n || 3 === n;
          if (o && B(t, !0, -1) && (b = !0, t.lineIndent > r ? w = 1 : t.lineIndent === r ? w = 0 : t.lineIndent < r && (w = -1)), 1 === w) for (;;) {
            const e = t.input.charCodeAt(t.position),
              n = E(t);
            if (b && (33 === e && null !== t.tag || 38 === e && null !== t.anchor)) break;
            if (!N(t) && !U(t)) break;
            null === I && (I = n), B(t, !0, -1) ? (b = !0, c = C, t.lineIndent > r ? w = 1 : t.lineIndent === r ? w = 0 : t.lineIndent < r && (w = -1)) : c = !1;
          }
          if (c && (c = b || i), 1 === w || 4 === n) if (u = 1 === n || 2 === n ? r : r + 1, g = t.position - t.lineStart, 1 === w) {
            if (c && (O(t, g) || D(t, g, u)) || function (e, t) {
              let r,
                n,
                s,
                o = !0;
              const i = e.tag;
              let a;
              const c = e.anchor;
              let l, u, d, p;
              const h = Object.create(null);
              let f,
                g,
                y,
                w = e.input.charCodeAt(e.position);
              if (91 === w) l = 93, p = !1, a = [];else {
                if (123 !== w) return !1;
                l = 125, p = !0, a = {};
              }
              for (null !== e.anchor && x(e, e.anchor, a), w = e.input.charCodeAt(++e.position); 0 !== w;) {
                if (B(e, !0, t), w = e.input.charCodeAt(e.position), w === l) return e.position++, e.tag = i, e.anchor = c, e.kind = p ? "mapping" : "sequence", e.result = a, !0;
                o ? 44 === w && k(e, "expected the node content, but found ','") : k(e, "missed comma between flow collection entries"), g = f = y = null, u = d = !1, 63 === w && m(e.input.charCodeAt(e.position + 1)) && (u = d = !0, e.position++, B(e, !0, t)), r = e.line, n = e.lineStart, s = e.position, $(e, t, 1, !1, !0), g = e.tag, f = e.result, B(e, !0, t), w = e.input.charCodeAt(e.position), !d && e.line !== r || 58 !== w || (u = !0, w = e.input.charCodeAt(++e.position), B(e, !0, t), $(e, t, 1, !1, !0), y = e.result), p ? J(e, a, h, g, f, y, r, n, s) : u ? a.push(J(e, null, h, g, f, y, r, n, s)) : a.push(f), B(e, !0, t), w = e.input.charCodeAt(e.position), 44 === w ? (o = !0, w = e.input.charCodeAt(++e.position)) : o = !1;
              }
              k(e, "unexpected end of the stream within a flow collection");
            }(t, u)) S = !0;else {
              const r = t.input.charCodeAt(t.position);
              null !== I && C && !c && 124 !== r && 62 !== r && F(t, I, I.position - I.lineStart, u) || a && function (t, r) {
                let n,
                  s,
                  o = 1,
                  i = !1,
                  a = !1,
                  c = r,
                  l = 0,
                  u = !1,
                  m = t.input.charCodeAt(t.position);
                if (124 === m) n = !1;else {
                  if (62 !== m) return !1;
                  n = !0;
                }
                for (t.kind = "scalar", t.result = ""; 0 !== m;) if (m = t.input.charCodeAt(++t.position), 43 === m || 45 === m) 1 === o ? o = 43 === m ? 3 : 2 : k(t, "repeat of a chomping mode identifier");else {
                  if (!((s = (h = m) >= 48 && h <= 57 ? h - 48 : -1) >= 0)) break;
                  0 === s ? k(t, "bad explicit indentation width of a block scalar; it cannot be less than one") : a ? k(t, "repeat of an indentation width identifier") : (c = r + s - 1, a = !0);
                }
                var h;
                if (p(m)) {
                  do {
                    m = t.input.charCodeAt(++t.position);
                  } while (p(m));
                  if (35 === m) do {
                    m = t.input.charCodeAt(++t.position);
                  } while (!d(m) && 0 !== m);
                }
                for (; 0 !== m;) {
                  for (R(t), t.lineIndent = 0, m = t.input.charCodeAt(t.position); (!a || t.lineIndent < c) && 32 === m;) t.lineIndent++, m = t.input.charCodeAt(++t.position);
                  if (!a && t.lineIndent > c && (c = t.lineIndent), d(m)) {
                    l++;
                    continue;
                  }
                  if (a || 0 !== c || k(t, "missing indentation for block scalar"), t.lineIndent < c) {
                    3 === o ? t.result += e.repeat("\n", i ? 1 + l : l) : 1 === o && i && (t.result += "\n");
                    break;
                  }
                  n ? p(m) ? (u = !0, t.result += e.repeat("\n", i ? 1 + l : l)) : u ? (u = !1, t.result += e.repeat("\n", l + 1)) : 0 === l ? i && (t.result += " ") : t.result += e.repeat("\n", l) : t.result += e.repeat("\n", i ? 1 + l : l), i = !0, a = !0, l = 0;
                  const r = t.position;
                  for (; !d(m) && 0 !== m;) m = t.input.charCodeAt(++t.position);
                  P(t, r, t.position, !1);
                }
                return !0;
              }(t, u) || function (e, t) {
                let r,
                  n,
                  s = e.input.charCodeAt(e.position);
                if (39 !== s) return !1;
                for (e.kind = "scalar", e.result = "", e.position++, r = n = e.position; 0 !== (s = e.input.charCodeAt(e.position));) if (39 === s) {
                  if (P(e, r, e.position, !0), s = e.input.charCodeAt(++e.position), 39 !== s) return !0;
                  r = e.position, e.position++, n = e.position;
                } else d(s) ? (P(e, r, n, !0), q(e, B(e, !1, t)), r = n = e.position) : e.position === e.lineStart && M(e) ? k(e, "unexpected end of the document within a single quoted scalar") : (e.position++, p(s) || (n = e.position));
                k(e, "unexpected end of the stream within a single quoted scalar");
              }(t, u) || function (e, t) {
                let r,
                  n,
                  s,
                  o = e.input.charCodeAt(e.position);
                if (34 !== o) return !1;
                for (e.kind = "scalar", e.result = "", e.position++, r = n = e.position; 0 !== (o = e.input.charCodeAt(e.position));) {
                  if (34 === o) return P(e, r, e.position, !0), e.position++, !0;
                  if (92 === o) {
                    if (P(e, r, e.position, !0), o = e.input.charCodeAt(++e.position), d(o)) B(e, !1, t);else if (o < 256 && v[o]) e.result += _[o], e.position++;else if ((s = 120 === (i = o) ? 2 : 117 === i ? 4 : 85 === i ? 8 : 0) > 0) {
                      let t = s,
                        r = 0;
                      for (; t > 0; t--) o = e.input.charCodeAt(++e.position), (s = f(o)) >= 0 ? r = (r << 4) + s : k(e, "expected hexadecimal character");
                      e.result += y(r), e.position++;
                    } else k(e, "unknown escape sequence");
                    r = n = e.position;
                  } else d(o) ? (P(e, r, n, !0), q(e, B(e, !1, t)), r = n = e.position) : e.position === e.lineStart && M(e) ? k(e, "unexpected end of the document within a double quoted scalar") : (e.position++, p(o) || (n = e.position));
                }
                var i;
                k(e, "unexpected end of the stream within a double quoted scalar");
              }(t, u) ? S = !0 : !function (e) {
                let t = e.input.charCodeAt(e.position);
                if (42 !== t) return !1;
                t = e.input.charCodeAt(++e.position);
                const r = e.position;
                for (; 0 !== t && !m(t) && !h(t);) t = e.input.charCodeAt(++e.position);
                e.position === r && k(e, "name of an alias node must contain at least one character");
                const n = e.input.slice(r, e.position);
                return s.call(e.anchorMap, n) || k(e, 'unidentified alias "' + n + '"'), e.result = e.anchorMap[n], B(e, !0, -1), !0;
              }(t) ? function (e, t, r) {
                let n, s, o, i, a, c;
                const l = e.kind,
                  u = e.result;
                let f = e.input.charCodeAt(e.position);
                if (m(f) || h(f) || 35 === f || 38 === f || 42 === f || 33 === f || 124 === f || 62 === f || 39 === f || 34 === f || 37 === f || 64 === f || 96 === f) return !1;
                if (63 === f || 45 === f) {
                  const t = e.input.charCodeAt(e.position + 1);
                  if (m(t) || r && h(t)) return !1;
                }
                for (e.kind = "scalar", e.result = "", n = s = e.position, o = !1; 0 !== f;) {
                  if (58 === f) {
                    const t = e.input.charCodeAt(e.position + 1);
                    if (m(t) || r && h(t)) break;
                  } else if (35 === f) {
                    if (m(e.input.charCodeAt(e.position - 1))) break;
                  } else {
                    if (e.position === e.lineStart && M(e) || r && h(f)) break;
                    if (d(f)) {
                      if (i = e.line, a = e.lineStart, c = e.lineIndent, B(e, !1, -1), e.lineIndent >= t) {
                        o = !0, f = e.input.charCodeAt(e.position);
                        continue;
                      }
                      e.position = s, e.line = i, e.lineStart = a, e.lineIndent = c;
                      break;
                    }
                  }
                  o && (P(e, n, s, !1), q(e, e.line - i), n = s = e.position, o = !1), p(f) || (s = e.position + 1), f = e.input.charCodeAt(++e.position);
                }
                return P(e, n, s, !1), !!e.result || (e.kind = l, e.result = u, !1);
              }(t, u, 1 === n) && (S = !0, null === t.tag && (t.tag = "?")) : (S = !0, null === t.tag && null === t.anchor || k(t, "alias node should not have any properties")), null !== t.anchor && x(t, t.anchor, t.result);
            }
          } else 0 === w && (S = c && O(t, g));
          if (null === t.tag) null !== t.anchor && x(t, t.anchor, t.result);else if ("?" === t.tag) {
            null !== t.result && "scalar" !== t.kind && k(t, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + t.kind + '"');
            for (let e = 0, r = t.implicitTypes.length; e < r; e += 1) if (l = t.implicitTypes[e], l.resolve(t.result)) {
              t.result = l.construct(t.result), t.tag = l.tag, null !== t.anchor && x(t, t.anchor, t.result);
              break;
            }
          } else if ("!" !== t.tag) {
            if (s.call(t.typeMap[t.kind || "fallback"], t.tag)) l = t.typeMap[t.kind || "fallback"][t.tag];else {
              l = null;
              const e = t.typeMap.multi[t.kind || "fallback"];
              for (let r = 0, n = e.length; r < n; r += 1) if (t.tag.slice(0, e[r].tag.length) === e[r].tag) {
                l = e[r];
                break;
              }
            }
            l || k(t, "unknown tag !<" + t.tag + ">"), null !== t.result && l.kind !== t.kind && k(t, "unacceptable node kind for !<" + t.tag + '> tag; it should be "' + l.kind + '", not "' + t.kind + '"'), l.resolve(t.result, t.tag) ? (t.result = l.construct(t.result, t.tag), null !== t.anchor && x(t, t.anchor, t.result)) : k(t, "cannot resolve a node with !<" + t.tag + "> explicit tag");
          }
          return null !== t.listener && t.listener("close", t), t.depth -= 1, null !== t.tag || null !== t.anchor || S;
        }
        function L(e) {
          const t = e.position;
          let r,
            n = !1;
          for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = Object.create(null), e.anchorMap = Object.create(null); 0 !== (r = e.input.charCodeAt(e.position)) && (B(e, !0, -1), r = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || 37 !== r));) {
            n = !0, r = e.input.charCodeAt(++e.position);
            let t = e.position;
            for (; 0 !== r && !m(r);) r = e.input.charCodeAt(++e.position);
            const o = e.input.slice(t, e.position),
              i = [];
            for (o.length < 1 && k(e, "directive name must not be less than one character in length"); 0 !== r;) {
              for (; p(r);) r = e.input.charCodeAt(++e.position);
              if (35 === r) {
                do {
                  r = e.input.charCodeAt(++e.position);
                } while (0 !== r && !d(r));
                break;
              }
              if (d(r)) break;
              for (t = e.position; 0 !== r && !m(r);) r = e.input.charCodeAt(++e.position);
              i.push(e.input.slice(t, e.position));
            }
            0 !== r && R(e), s.call(T, o) ? T[o](e, o, i) : I(e, 'unknown document directive "' + o + '"');
          }
          B(e, !0, -1), 0 === e.lineIndent && 45 === e.input.charCodeAt(e.position) && 45 === e.input.charCodeAt(e.position + 1) && 45 === e.input.charCodeAt(e.position + 2) ? (e.position += 3, B(e, !0, -1)) : n && k(e, "directives end mark is expected"), $(e, e.lineIndent - 1, 4, !1, !0), B(e, !0, -1), e.checkLineBreaks && i.test(e.input.slice(t, e.position)) && I(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && M(e) ? 46 === e.input.charCodeAt(e.position) && (e.position += 3, B(e, !0, -1)) : e.position < e.length - 1 && k(e, "end of the stream or a document separator is expected");
        }
        function j(e, t) {
          t = t || {}, 0 !== (e = String(e)).length && (10 !== e.charCodeAt(e.length - 1) && 13 !== e.charCodeAt(e.length - 1) && (e += "\n"), 65279 === e.charCodeAt(0) && (e = e.slice(1)));
          const r = new b(e, t),
            n = e.indexOf("\0");
          for (-1 !== n && (r.position = n, k(r, "null byte is not allowed in input")), r.input += "\0"; 32 === r.input.charCodeAt(r.position);) r.lineIndent += 1, r.position += 1;
          for (; r.position < r.length - 1;) L(r);
          return r.documents;
        }
        return ul.loadAll = function (e, t, r) {
          null !== t && "object" == typeof t && void 0 === r && (r = t, t = null);
          const n = j(e, r);
          if ("function" != typeof t) return n;
          for (let e = 0, r = n.length; e < r; e += 1) t(n[e]);
        }, ul.load = function (e, r) {
          const n = j(e, r);
          if (0 !== n.length) {
            if (1 === n.length) return n[0];
            throw new t("expected a single document in the stream, but found more");
          }
        }, ul;
      }
      var Ml,
        ql,
        Ol = {};