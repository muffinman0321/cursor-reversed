function Dl() {
        if (Ml) return Ol;
        Ml = 1;
        const e = pl(),
          t = ml(),
          r = Rl(),
          n = Object.prototype.toString,
          s = Object.prototype.hasOwnProperty,
          o = 65279,
          i = {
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
          a = ["y", "Y", "yes", "Yes", "YES", "on", "On", "ON", "n", "N", "no", "No", "NO", "off", "Off", "OFF"],
          c = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
        function l(r) {
          let n, s;
          const o = r.toString(16).toUpperCase();
          if (r <= 255) n = "x", s = 2;else if (r <= 65535) n = "u", s = 4;else {
            if (!(r <= 4294967295)) throw new t("code point within a string may not be greater than 0xFFFFFFFF");
            n = "U", s = 8;
          }
          return "\\" + n + e.repeat("0", s - o.length) + o;
        }
        function u(t) {
          this.schema = t.schema || r, this.indent = Math.max(1, t.indent || 2), this.noArrayIndent = t.noArrayIndent || !1, this.skipInvalid = t.skipInvalid || !1, this.flowLevel = e.isNothing(t.flowLevel) ? -1 : t.flowLevel, this.styleMap = function (e, t) {
            if (null === t) return {};
            const r = {},
              n = Object.keys(t);
            for (let o = 0, i = n.length; o < i; o += 1) {
              let i = n[o],
                a = String(t[i]);
              "!!" === i.slice(0, 2) && (i = "tag:yaml.org,2002:" + i.slice(2));
              const c = e.compiledTypeMap.fallback[i];
              c && s.call(c.styleAliases, a) && (a = c.styleAliases[a]), r[i] = a;
            }
            return r;
          }(this.schema, t.styles || null), this.sortKeys = t.sortKeys || !1, this.lineWidth = t.lineWidth || 80, this.noRefs = t.noRefs || !1, this.noCompatMode = t.noCompatMode || !1, this.condenseFlow = t.condenseFlow || !1, this.quotingType = '"' === t.quotingType ? 2 : 1, this.forceQuotes = t.forceQuotes || !1, this.replacer = "function" == typeof t.replacer ? t.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
        }
        function d(t, r) {
          const n = e.repeat(" ", r);
          let s = 0,
            o = "";
          const i = t.length;
          for (; s < i;) {
            let e;
            const r = t.indexOf("\n", s);
            -1 === r ? (e = t.slice(s), s = i) : (e = t.slice(s, r + 1), s = r + 1), e.length && "\n" !== e && (o += n), o += e;
          }
          return o;
        }
        function p(t, r) {
          return "\n" + e.repeat(" ", t.indent * r);
        }
        function m(e) {
          return 32 === e || 9 === e;
        }
        function h(e) {
          return e >= 32 && e <= 126 || e >= 161 && e <= 55295 && 8232 !== e && 8233 !== e || e >= 57344 && e <= 65533 && e !== o || e >= 65536 && e <= 1114111;
        }
        function f(e) {
          return h(e) && e !== o && 13 !== e && 10 !== e;
        }
        function g(e, t, r) {
          const n = f(e),
            s = n && !m(e);
          return (r ? n : n && 44 !== e && 91 !== e && 93 !== e && 123 !== e && 125 !== e) && 35 !== e && !(58 === t && !s) || f(t) && !m(t) && 35 === e || 58 === t && s;
        }
        function y(e, t) {
          const r = e.charCodeAt(t);
          let n;
          return r >= 55296 && r <= 56319 && t + 1 < e.length && (n = e.charCodeAt(t + 1), n >= 56320 && n <= 57343) ? 1024 * (r - 55296) + n - 56320 + 65536 : r;
        }
        function w(e) {
          return /^\n* /.test(e);
        }
        function v(e, t, r, n, s, i, a, c) {
          let l,
            u = 0,
            d = null,
            p = !1,
            f = !1;
          const v = -1 !== n;
          let _ = -1,
            b = h(S = y(e, 0)) && S !== o && !m(S) && 45 !== S && 63 !== S && 58 !== S && 44 !== S && 91 !== S && 93 !== S && 123 !== S && 125 !== S && 35 !== S && 38 !== S && 42 !== S && 33 !== S && 124 !== S && 61 !== S && 62 !== S && 39 !== S && 34 !== S && 37 !== S && 64 !== S && 96 !== S && function (e) {
              return !m(e) && 58 !== e;
            }(y(e, e.length - 1));
          var S;
          if (t || a) for (l = 0; l < e.length; u >= 65536 ? l += 2 : l++) {
            if (u = y(e, l), !h(u)) return 5;
            b = b && g(u, d, c), d = u;
          } else {
            for (l = 0; l < e.length; u >= 65536 ? l += 2 : l++) {
              if (u = y(e, l), 10 === u) p = !0, v && (f = f || l - _ - 1 > n && " " !== e[_ + 1], _ = l);else if (!h(u)) return 5;
              b = b && g(u, d, c), d = u;
            }
            f = f || v && l - _ - 1 > n && " " !== e[_ + 1];
          }
          return p || f ? r > 9 && w(e) ? 5 : a ? 2 === i ? 5 : 2 : f ? 4 : 3 : !b || a || s(e) ? 2 === i ? 5 : 2 : 1;
        }
        function _(e, r, n, s, o) {
          e.dump = function () {
            if (0 === r.length) return 2 === e.quotingType ? '""' : "''";
            if (!e.noCompatMode && (-1 !== a.indexOf(r) || c.test(r))) return 2 === e.quotingType ? '"' + r + '"' : "'" + r + "'";
            const u = e.indent * Math.max(1, n),
              p = -1 === e.lineWidth ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - u),
              m = s || e.flowLevel > -1 && n >= e.flowLevel;
            switch (v(r, m, e.indent, p, (function (t) {
              return function (e, t) {
                for (let r = 0, n = e.implicitTypes.length; r < n; r += 1) if (e.implicitTypes[r].resolve(t)) return !0;
                return !1;
              }(e, t);
            }), e.quotingType, e.forceQuotes && !s, o)) {
              case 1:
                return r;
              case 2:
                return "'" + r.replace(/'/g, "''") + "'";
              case 3:
                return "|" + b(r, e.indent) + S(d(r, u));
              case 4:
                return ">" + b(r, e.indent) + S(d(function (e, t) {
                  const r = /(\n+)([^\n]*)/g;
                  let n,
                    s,
                    o = function () {
                      let n = e.indexOf("\n");
                      return n = -1 !== n ? n : e.length, r.lastIndex = n, k(e.slice(0, n), t);
                    }(),
                    i = "\n" === e[0] || " " === e[0];
                  for (; s = r.exec(e);) {
                    const e = s[1],
                      r = s[2];
                    n = " " === r[0], o += e + (i || n || "" === r ? "" : "\n") + k(r, t), i = n;
                  }
                  return o;
                }(r, p), u));
              case 5:
                return '"' + function (e) {
                  let t = "",
                    r = 0;
                  for (let n = 0; n < e.length; r >= 65536 ? n += 2 : n++) {
                    r = y(e, n);
                    const s = i[r];
                    !s && h(r) ? (t += e[n], r >= 65536 && (t += e[n + 1])) : t += s || l(r);
                  }
                  return t;
                }(r) + '"';
              default:
                throw new t("impossible error: invalid scalar style");
            }
          }();
        }
        function b(e, t) {
          const r = w(e) ? String(t) : "",
            n = "\n" === e[e.length - 1];
          return r + (n && ("\n" === e[e.length - 2] || "\n" === e) ? "+" : n ? "" : "-") + "\n";
        }
        function S(e) {
          return "\n" === e[e.length - 1] ? e.slice(0, -1) : e;
        }
        function k(e, t) {
          if ("" === e || " " === e[0]) return e;
          const r = / [^ ]/g;
          let n,
            s,
            o = 0,
            i = 0,
            a = 0,
            c = "";
          for (; n = r.exec(e);) a = n.index, a - o > t && (s = i > o ? i : a, c += "\n" + e.slice(o, s), o = s + 1), i = a;
          return c += "\n", e.length - o > t && i > o ? c += e.slice(o, i) + "\n" + e.slice(i + 1) : c += e.slice(o), c.slice(1);
        }
        function I(e, t, r, n) {
          let s = "";
          const o = e.tag;
          for (let o = 0, i = r.length; o < i; o += 1) {
            let i = r[o];
            e.replacer && (i = e.replacer.call(r, String(o), i)), (E(e, t + 1, i, !0, !0, !1, !0) || void 0 === i && E(e, t + 1, null, !0, !0, !1, !0)) && (n && "" === s || (s += p(e, t)), e.dump && 10 === e.dump.charCodeAt(0) ? s += "-" : s += "- ", s += e.dump);
          }
          e.tag = o, e.dump = s || "[]";
        }
        function x(e, r, o) {
          const i = o ? e.explicitTypes : e.implicitTypes;
          for (let a = 0, c = i.length; a < c; a += 1) {
            const c = i[a];
            if ((c.instanceOf || c.predicate) && (!c.instanceOf || "object" == typeof r && r instanceof c.instanceOf) && (!c.predicate || c.predicate(r))) {
              if (o ? c.multi && c.representName ? e.tag = c.representName(r) : e.tag = c.tag : e.tag = "?", c.represent) {
                const o = e.styleMap[c.tag] || c.defaultStyle;
                let i;
                if ("[object Function]" === n.call(c.represent)) i = c.represent(r, o);else {
                  if (!s.call(c.represent, o)) throw new t("!<" + c.tag + '> tag resolver accepts not "' + o + '" style');
                  i = c.represent[o](r, o);
                }
                e.dump = i;
              }
              return !0;
            }
          }
          return !1;
        }
        function E(e, r, s, o, i, a, c) {
          e.tag = null, e.dump = s, x(e, s, !1) || x(e, s, !0);
          const l = n.call(e.dump),
            u = o;
          o && (o = e.flowLevel < 0 || e.flowLevel > r);
          const d = "[object Object]" === l || "[object Array]" === l;
          let m, h;
          if (d && (m = e.duplicates.indexOf(s), h = -1 !== m), (null !== e.tag && "?" !== e.tag || h || 2 !== e.indent && r > 0) && (i = !1), h && e.usedDuplicates[m]) e.dump = "*ref_" + m;else {
            if (d && h && !e.usedDuplicates[m] && (e.usedDuplicates[m] = !0), "[object Object]" === l) o && 0 !== Object.keys(e.dump).length ? (!function (e, r, n, s) {
              let o = "";
              const i = e.tag,
                a = Object.keys(n);
              if (!0 === e.sortKeys) a.sort();else if ("function" == typeof e.sortKeys) a.sort(e.sortKeys);else if (e.sortKeys) throw new t("sortKeys must be a boolean or a function");
              for (let t = 0, i = a.length; t < i; t += 1) {
                let i = "";
                s && "" === o || (i += p(e, r));
                const c = a[t];
                let l = n[c];
                if (e.replacer && (l = e.replacer.call(n, c, l)), !E(e, r + 1, c, !0, !0, !0)) continue;
                const u = null !== e.tag && "?" !== e.tag || e.dump && e.dump.length > 1024;
                u && (e.dump && 10 === e.dump.charCodeAt(0) ? i += "?" : i += "? "), i += e.dump, u && (i += p(e, r)), E(e, r + 1, l, !0, u) && (e.dump && 10 === e.dump.charCodeAt(0) ? i += ":" : i += ": ", i += e.dump, o += i);
              }
              e.tag = i, e.dump = o || "{}";
            }(e, r, e.dump, i), h && (e.dump = "&ref_" + m + e.dump)) : (!function (e, t, r) {
              let n = "";
              const s = e.tag,
                o = Object.keys(r);
              for (let s = 0, i = o.length; s < i; s += 1) {
                let i = "";
                "" !== n && (i += ", "), e.condenseFlow && (i += '"');
                const a = o[s];
                let c = r[a];
                e.replacer && (c = e.replacer.call(r, a, c)), E(e, t, a, !1, !1) && (e.dump.length > 1024 && (i += "? "), i += e.dump + (e.condenseFlow ? '"' : "") + ":" + (e.condenseFlow ? "" : " "), E(e, t, c, !1, !1) && (i += e.dump, n += i));
              }
              e.tag = s, e.dump = "{" + n + "}";
            }(e, r, e.dump), h && (e.dump = "&ref_" + m + " " + e.dump));else if ("[object Array]" === l) o && 0 !== e.dump.length ? (e.noArrayIndent && !c && r > 0 ? I(e, r - 1, e.dump, i) : I(e, r, e.dump, i), h && (e.dump = "&ref_" + m + e.dump)) : (!function (e, t, r) {
              let n = "";
              const s = e.tag;
              for (let s = 0, o = r.length; s < o; s += 1) {
                let o = r[s];
                e.replacer && (o = e.replacer.call(r, String(s), o)), (E(e, t, o, !1, !1) || void 0 === o && E(e, t, null, !1, !1)) && ("" !== n && (n += "," + (e.condenseFlow ? "" : " ")), n += e.dump);
              }
              e.tag = s, e.dump = "[" + n + "]";
            }(e, r, e.dump), h && (e.dump = "&ref_" + m + " " + e.dump));else {
              if ("[object String]" !== l) {
                if ("[object Undefined]" === l) return !1;
                if (e.skipInvalid) return !1;
                throw new t("unacceptable kind of an object to dump " + l);
              }
              "?" !== e.tag && _(e, e.dump, r, a, u);
            }
            if (null !== e.tag && "?" !== e.tag) {
              let t = encodeURI("!" === e.tag[0] ? e.tag.slice(1) : e.tag).replace(/!/g, "%21");
              t = "!" === e.tag[0] ? "!" + t : "tag:yaml.org,2002:" === t.slice(0, 18) ? "!!" + t.slice(18) : "!<" + t + ">", e.dump = t + " " + e.dump;
            }
          }
          return !0;
        }
        function C(e, t) {
          const r = [],
            n = [];
          T(e, r, n);
          const s = n.length;
          for (let e = 0; e < s; e += 1) t.duplicates.push(r[n[e]]);
          t.usedDuplicates = new Array(s);
        }
        function T(e, t, r) {
          if (null !== e && "object" == typeof e) {
            const n = t.indexOf(e);
            if (-1 !== n) -1 === r.indexOf(n) && r.push(n);else if (t.push(e), Array.isArray(e)) for (let n = 0, s = e.length; n < s; n += 1) T(e[n], t, r);else {
              const n = Object.keys(e);
              for (let s = 0, o = n.length; s < o; s += 1) T(e[n[s]], t, r);
            }
          }
        }
        return Ol.dump = function (e, t) {
          const r = new u(t = t || {});
          r.noRefs || C(e, r);
          let n = e;
          return r.replacer && (n = r.replacer.call({
            "": n
          }, "", n)), E(r, 0, n, !0, !0) ? r.dump + "\n" : "";
        }, Ol;
      }
      var Nl = function () {
        if (ql) return ll;
        ql = 1;
        const e = Bl(),
          t = Dl();
        function r(e, t) {
          return function () {
            throw new Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
          };
        }
        return ll.Type = hl(), ll.Schema = fl(), ll.FAILSAFE_SCHEMA = vl(), ll.JSON_SCHEMA = Il(), ll.CORE_SCHEMA = xl(), ll.DEFAULT_SCHEMA = Rl(), ll.load = e.load, ll.loadAll = e.loadAll, ll.dump = t.dump, ll.YAMLException = ml(), ll.types = {
          binary: Tl(),
          float: kl(),
          map: wl(),
          null: _l(),
          pairs: Al(),
          set: Jl(),
          timestamp: El(),
          bool: bl(),
          int: Sl(),
          merge: Cl(),
          omap: Pl(),
          seq: yl(),
          str: gl()
        }, ll.safeLoad = r("safeLoad", "load"), ll.safeLoadAll = r("safeLoadAll", "loadAll"), ll.safeDump = r("safeDump", "dump"), ll;
      }();
      const Ul = wc(Nl),
        {
          Type: Fl,
          Schema: $l,
          FAILSAFE_SCHEMA: Ll,
          JSON_SCHEMA: jl,
          CORE_SCHEMA: Gl,
          DEFAULT_SCHEMA: zl,
          load: Hl,
          loadAll: Wl,
          dump: Kl,
          YAMLException: Vl,
          types: Yl,
          safeLoad: Zl,
          safeLoadAll: Ql,
          safeDump: Xl
        } = Ul,
        eu = [".md", ".mdc", ".markdown"],
        tu = [...eu, ".txt"],
        ru = /^---\s*\n([\s\S]*?)\n---/;
      function nu(e) {
        return e.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9.-]/g, "");
      }
      function su(e) {
        const t = e.match(ru);
        if (!t) return {};
        try {
          const e = Ul.load(t[1], {
            schema: Ul.JSON_SCHEMA
          });
          if (!e || "object" != typeof e) return {};
          const r = null !== e.metadata && "object" == typeof e.metadata ? e.metadata : void 0,
            n = ou(e.environments ?? r?.environments);
          return {
            disabledEnvironments: ou(e["disabled-environments"] ?? r?.disabledEnvironments),
            environments: n,
            name: "string" == typeof e.name ? e.name : void 0,
            description: "string" == typeof e.description ? e.description : void 0
          };
        } catch {
          const e = t[1],
            r = e.match(/^name:\s*(.+)$/m),
            n = e.match(/^description:\s*(.+)$/m);
          return r || n ? {
            name: r ? r[1].trim() : void 0,
            description: n ? n[1].trim() : void 0
          } : {};
        }
      }
      function ou(e) {
        if (Array.isArray(e)) {
          const t = e.filter(e => "string" == typeof e && e.length > 0);
          return 0 === t.length ? void 0 : t;
        }
        if ("string" == typeof e) {
          const t = e.split(",").map(e => e.trim()).filter(e => e.length > 0);
          return 0 === t.length ? void 0 : t;
        }
      }
      function iu(e) {
        return nu((0, E.basename)(e).replace(/\.(md|mdc|markdown|txt)$/i, ""));
      }
      function au(e) {
        const t = new Set(),
          r = [];
        for (const n of e) t.has(n.name) || (t.add(n.name), r.push(n));
        return r;
      }
      class cu {
        constructor(e) {
          this.fetcher = e;
        }
        async discoverComponents(e = {}) {
          const t = e.basePath ?? "",
            r = t ? `${t}/` : "",
            n = e.manifest;
          let s;
          try {
            s = await this.fetcher.listDirectory(t);
          } catch {
            s = [];
          }
          const o = new Set(s.filter(e => "dir" === e.type).map(e => e.name.toLowerCase())),
            i = xe.filter(e => s.some(t => "file" === t.type && t.name === e)),
            a = s.some(e => "file" === e.type && "SKILL.md" === e.name),
            [c, l, u, d, p, m, h] = await Promise.all([a && void 0 === n?.skills ? this.discoverRootSkill(r) : Promise.resolve(null), void 0 !== n?.skills ? this.discoverFromManifestPaths(r, n.skills, !0, eu) : o.has("skills") ? this.discoverSkills(`${r}skills`) : Promise.resolve([]), void 0 !== n?.agents ? this.discoverFromManifestPaths(r, n.agents, !1, eu) : o.has("agents") ? this.discoverMarkdownComponents(`${r}agents`, eu) : Promise.resolve([]), void 0 !== n?.hooks ? this.discoverHooksFromManifest(r, n.hooks) : o.has("hooks") ? this.discoverHooksFromJson(`${r}hooks/hooks.json`) : Promise.resolve([]), void 0 !== n?.commands ? this.discoverFromManifestPaths(r, n.commands, !1, tu) : o.has("commands") ? this.discoverMarkdownComponents(`${r}commands`, tu) : Promise.resolve([]), void 0 !== n?.rules ? this.discoverFromManifestPaths(r, n.rules, !1, eu) : o.has("rules") ? this.discoverMarkdownComponents(`${r}rules`, eu) : Promise.resolve([]), this.discoverMcpServers(r, n?.mcpServers, i)]);
          return {
            skills: au(c ? [c, ...l] : l),
            agents: au(u),
            hooks: d,
            commands: au(p),
            rules: au(m),
            mcpServers: h.servers,
            mcpVariables: h.variables,
            mcpConfigs: h.configs
          };
        }
        async discoverHooksFromJson(e) {
          try {
            if (!(await this.fetcher.fileExists(e))) return [];
            const {
                content: t
              } = await this.fetcher.fetchFile(e),
              r = JSON.parse(t);
            if (!r.hooks || "object" != typeof r.hooks || Array.isArray(r.hooks)) return [];
            return Object.keys(r.hooks).map(t => ({
              name: nu(t),
              path: e,
              description: `Hook: ${t}`
            }));
          } catch {
            return [];
          }
        }
        async discoverHooksFromManifest(e, t) {
          if ("string" == typeof t) {
            if (!ge(t)) return [];
            const r = `${e}${t.replace(/^\.\//, "")}`;
            return r.endsWith(".json") ? this.discoverHooksFromJson(r) : this.discoverHooksFromJson(`${r}/hooks.json`);
          }
          const r = t.hooks ?? t;
          if (!r || "object" != typeof r || Array.isArray(r)) return [];
          return Object.keys(r).map(e => ({
            name: nu(e),
            path: "manifest",
            description: `Hook: ${e}`
          }));
        }
        async discoverFromManifestPaths(e, t, r = !1, n = eu) {
          if ("string" == typeof t) {
            if (!ge(t)) return [];
            const s = `${e}${t.replace(/^\.\//, "")}`.replace(/\/$/, "");
            return r ? this.discoverSkills(s) : this.discoverMarkdownComponents(s, n);
          }
          const s = [];
          for (const n of t) try {
            if (!ge(n)) continue;
            const t = `${e}${n.replace(/^\.\//, "")}`;
            if (r) {
              const e = t.endsWith("SKILL.md") ? t : `${t.replace(/\/$/, "")}/SKILL.md`;
              if (!(await this.fetcher.fileExists(e))) {
                const e = t.replace(/\/$/, ""),
                  r = await this.discoverSkills(e);
                s.push(...r);
                continue;
              }
              let r = iu(t.endsWith("SKILL.md") ? t.slice(0, -8).replace(/\/$/, "") : t);
              const {
                  content: n
                } = await this.fetcher.fetchFile(e),
                o = su(n);
              if (r = o.name ?? r, r) {
                const t = {
                  disabledEnvironments: o.disabledEnvironments,
                  environments: o.environments,
                  name: nu(r),
                  path: e
                };
                void 0 !== o.description && (t.description = o.description), s.push(t);
              }
            } else {
              if (!(await this.fetcher.fileExists(t))) continue;
              let e = iu(t);
              const {
                  content: r
                } = await this.fetcher.fetchFile(t),
                n = su(r);
              e = n.name ?? e;
              const o = n.description;
              if (e) {
                const r = {
                  name: nu(e),
                  path: t
                };
                void 0 !== o && (r.description = o), s.push(r);
              }
            }
          } catch {}
          return s;
        }
        async discoverMarkdownComponents(e, t = eu, r = new Set()) {
          let n;
          try {
            n = await this.fetcher.listDirectory(e, r);
          } catch {
            return [];
          }
          const s = n.filter(e => "file" === e.type && t.some(t => e.name.endsWith(t))),
            o = n.filter(e => "dir" === e.type),
            [i, a] = await Promise.all([Promise.all(s.map(async e => {
              try {
                let t = iu(e.name);
                const {
                    content: r
                  } = await this.fetcher.fetchFile(e.path),
                  n = su(r);
                t = n.name ? nu(n.name) : t;
                const s = n.description;
                if (!t) return null;
                const o = {
                  name: t,
                  path: e.path
                };
                return void 0 !== s && (o.description = s), o;
              } catch {
                return null;
              }
            })), Promise.all(o.map(e => this.discoverMarkdownComponents(e.path, t, r)))]);
          return [...i.filter(e => null !== e), ...a.flat()];
        }
        async discoverRootSkill(e) {
          try {
            const t = `${e}SKILL.md`;
            let r = nu((0, E.basename)(e.replace(/[\\/]+$/, "")));
            const {
                content: n
              } = await this.fetcher.fetchFile(t),
              s = su(n);
            if (r = s.name ? nu(s.name) : r, !r) return null;
            const o = {
              disabledEnvironments: s.disabledEnvironments,
              environments: s.environments,
              name: r,
              path: t
            };
            return void 0 !== s.description && (o.description = s.description), o;
          } catch {
            return null;
          }
        }
        async discoverSkills(e) {
          let t;
          try {
            t = await this.fetcher.listDirectory(e);
          } catch {
            return [];
          }
          const r = t.filter(e => "dir" === e.type);
          return (await Promise.all(r.map(async e => {
            try {
              const t = `${e.path}/SKILL.md`;
              if (!(await this.fetcher.fileExists(t))) return null;
              const {
                  content: r
                } = await this.fetcher.fetchFile(t),
                n = su(r),
                s = n.name ? nu(n.name) : nu(e.name);
              if (!s) return null;
              const o = {
                disabledEnvironments: n.disabledEnvironments,
                environments: n.environments,
                name: s,
                path: t
              };
              return void 0 !== n.description && (o.description = n.description), o;
            } catch {
              return null;
            }
          }))).filter(e => null !== e);
        }
        async discoverMcpServers(e, t, r) {
          const n = new Map(),
            s = async t => {
              const r = n.get(t);
              if (void 0 !== r) return r;
              const s = this.fetcher.fetchFile(`${e}${t}`).then(({
                content: e
              }) => e).catch(() => null);
              return n.set(t, s), s;
            },
            o = async n => Me(s, t, void 0 !== t ? "manifest" : void 0, {
              fallbackFileNames: r,
              manifestPrecedence: n,
              toSourcePath: t => `${e}${t}`,
              parserOptions: {
                skipExpansion: !0
              }
            }),
            i = await o("fill");
          if (void 0 === i?.mcpServers) return {
            servers: [],
            variables: void 0,
            configs: void 0
          };
          const a = void 0 === t ? i : await o("override"),
            c = a?.mcpServers ?? i.mcpServers,
            l = {};
          for (const [e, t] of Object.entries(c)) l[e] = t;
          return {
            servers: Object.keys(i.mcpServers).map(e => ({
              name: nu(e),
              path: i.mcpServerSourcePaths?.[e] ?? "manifest"
            })),
            variables: k(a ?? i),
            configs: l
          };
        }
      }
      function lu(e) {
        const t = e ?? process.env.HOME ?? "";
        return (0, E.join)(t, ".claude");
      }
      async function uu(e) {
        const t = lu(e),
          r = (0, E.join)(t, "settings.json");
        try {
          const e = await (0, ve.readFile)(r, "utf-8");
          return JSON.parse(e);
        } catch (e) {
          return e.code, null;
        }
      }
      async function du(e) {
        const t = {
          enabledPlugins: {}
        };
        let r = !1;
        const n = (0, E.join)(e, ".claude", "settings.json");
        try {
          const e = await (0, ve.readFile)(n, "utf-8"),
            s = JSON.parse(e);
          s.enabledPlugins && (Object.assign(t.enabledPlugins, s.enabledPlugins), r = !0);
        } catch {}
        const s = (0, E.join)(e, ".claude", "settings.local.json");
        try {
          const e = await (0, ve.readFile)(s, "utf-8"),
            n = JSON.parse(e);
          n.enabledPlugins && (Object.assign(t.enabledPlugins, n.enabledPlugins), r = !0);
        } catch {}
        return r ? t : null;
      }
      const pu = 10485760;
      async function mu(e) {
        try {
          return (await (0, ve.lstat)(e)).isSymbolicLink();
        } catch {
          return !1;
        }
      }
      async function hu(e) {
        if (await mu(e)) throw new Error(`Refusing to read symlink: ${e}`);
        return (0, ve.readFile)(e, "utf-8");
      }
      async function fu(e) {
        if ((await (0, ve.stat)(e)).size > pu) throw new Error(`File ${e} exceeds maximum size of 10485760 bytes`);
      }
      Error;
      function gu(e) {
        const t = e instanceof Error ? e.message : String(e);
        return /timed?\s*out/i.test(t) ? "timeout" : /clone|fetch|git/i.test(t) ? "clone" : /manifest|marketplace\.json/i.test(t) ? "manifest" : /parse|invalid|malformed/i.test(t) ? "parse" : /install|download|copy/i.test(t) ? "install" : "unknown";
      }
      function yu(e, t) {
        const r = new Map(),
          n = (0, E.resolve)(e),
          s = (0, E.resolve)(t?.symlinkTargetRoot ?? n),
          o = (0, ve.realpath)(s).catch(() => s);
        function i(e) {
          const t = (0, E.resolve)(e);
          try {
            return Pa(n, t);
          } catch {
            throw new Error(`Path escapes plugin directory: ${e}`);
          }
        }
        async function a(e) {
          const t = i(e),
            r = await o,
            n = await (0, ve.realpath)(t);
          try {
            return Pa(r, n);
          } catch {
            throw new Error(`Path escapes plugin directory via symlink: ${e}`);
          }
        }
        return {
          async listDirectory(t, r) {
            const n = i(t ? (0, E.join)(e, t) : e);
            try {
              const e = await a(n);
              if (r?.has(e)) return [];
              r?.add(e);
              const s = await (0, ve.readdir)(e, {
                  withFileTypes: !0
                }),
                o = [];
              for (const e of s) {
                const r = (0, E.join)(n, e.name);
                let s = e.isDirectory() ? "dir" : "file";
                if (e.isSymbolicLink()) try {
                  const e = await a(r);
                  s = (await (0, ve.stat)(e)).isDirectory() ? "dir" : "file";
                } catch {
                  continue;
                }
                o.push({
                  name: e.name,
                  type: s,
                  path: t ? `${t}/${e.name}` : e.name
                });
              }
              return o;
            } catch {
              return [];
            }
          },
          async fetchFile(t) {
            const n = r.get(t);
            if (void 0 !== n) return {
              content: n
            };
            const s = i((0, E.join)(e, t)),
              o = await a(s);
            await fu(o);
            const c = await (0, ve.readFile)(o, "utf-8");
            return r.set(t, c), {
              content: c
            };
          },
          async fileExists(t) {
            try {
              const r = i((0, E.join)(e, t)),
                n = await a(r);
              return (await (0, ve.stat)(n)).isFile();
            } catch {
              return !1;
            }
          }
        };
      }
      async function wu({
        installPath: e,
        logo: t
      }) {
        const r = t?.trim();
        if (r && !(0, E.isAbsolute)(r) && !r.includes("://")) try {
          const t = await (0, ve.realpath)(e),
            n = Pa(t, r),
            s = await (0, ve.realpath)(n);
          Pa(t, s);
          if (!(await (0, ve.stat)(s)).isFile()) return;
          return await fu(s), (0, mc.pathToFileURL)(s).href;
        } catch {
          return;
        }
      }
      function vu(e) {
        const t = {};
        return void 0 !== e.version && (t.version = e.version), void 0 !== e.homepage && (t.homepage = e.homepage), void 0 !== e.repository && (t.repository = e.repository), t;
      }
      function _u(e) {
        return void 0 !== e.version || void 0 !== e.homepage || void 0 !== e.repository;
      }
      function bu(e, t) {
        return vu({
          version: e.version ?? t?.version,
          homepage: e.homepage ?? t?.homepage,
          repository: e.repository ?? t?.repository
        });
      }
      async function Su(e, t, r) {
        let n;
        for (const s of q) {
          const o = (0, E.join)(e, s);
          let i;
          try {
            if (await mu(o)) continue;
            if (!(await (0, ve.stat)(o)).isFile()) continue;
            await fu(o), i = await hu(o);
          } catch {
            continue;
          }
          const a = me(i);
          if (!a.success) continue;
          const c = a.data,
            l = c.commands,
            u = c.agents,
            d = c.skills,
            p = c.rules,
            m = c.hooks,
            h = c.mcpServers,
            f = void 0 !== l || void 0 !== u || void 0 !== d || void 0 !== p || void 0 !== m || void 0 !== h,
            g = "string" == typeof c.displayName ? c.displayName : void 0,
            y = "string" == typeof c.description ? c.description : void 0,
            w = c.author?.name,
            v = await wu({
              installPath: e,
              logo: c.logo
            }),
            _ = vu(c),
            b = c.variables,
            S = c.capabilities,
            k = void 0 !== g || void 0 !== y || void 0 !== w || void 0 !== v || void 0 !== b || void 0 !== S;
          if (!f && !k && !_u(_)) continue;
          if (!f && !k) {
            n = n ? {
              ...n,
              fields: bu(n.fields, _)
            } : {
              fields: _,
              path: o,
              relPath: s,
              unrecognizedSchemaId: a.unrecognizedSchemaId
            };
            continue;
          }
          void 0 !== a.unrecognizedSchemaId && r.log("debug", `${t}: ${s} declares an unrecognized $schema, loading anyway: ${a.unrecognizedSchemaId}`);
          const I = bu(_, n?.fields);
          return {
            manifestFilePath: o,
            ...(f && {
              manifestOptions: {
                commands: l,
                agents: u,
                skills: d,
                rules: p,
                hooks: m,
                mcpServers: h
              }
            }),
            ...((k || _u(I)) && {
              metadata: {
                displayName: g,
                description: y,
                authorName: w,
                logoUrl: v,
                ...I,
                variables: b,
                capabilities: S
              }
            })
          };
        }
        if (void 0 !== n) return void 0 !== n.unrecognizedSchemaId && r.log("debug", `${t}: ${n.relPath} declares an unrecognized $schema, loading anyway: ${n.unrecognizedSchemaId}`), {
          manifestFilePath: n.path,
          metadata: n.fields
        };
      }
      function ku(e) {
        return {
          name: e.name,
          ...(e.description ? {
            description: e.description
          } : {})
        };
      }
      async function Iu(e, t) {
        const r = (await async function (e) {
            for (const t of q) {
              const r = (0, E.join)(e, t);
              try {
                if (await mu(r)) continue;
                if (!(await (0, ve.stat)(r)).isFile()) continue;
                await fu(r);
                const e = me(await hu(r));
                if (e.success) return e.data;
              } catch {}
            }
          }(e)) ?? {},
          n = void 0 === r.commands && void 0 === r.agents && void 0 === r.skills && void 0 === r.rules && void 0 === r.hooks && void 0 === r.mcpServers ? void 0 : {
            commands: r.commands,
            agents: r.agents,
            skills: r.skills,
            rules: r.rules,
            hooks: r.hooks,
            mcpServers: r.mcpServers
          },
          s = new cu(yu(e, {
            symlinkTargetRoot: t?.symlinkTargetRoot
          })),
          o = await s.discoverComponents({
            manifest: n
          });
        return {
          manifest: r,
          skills: o.skills.map(ku),
          subagents: o.agents.map(ku),
          hooks: o.hooks.map(ku),
          rules: o.rules.map(ku),
          mcpServers: o.mcpServers.map(ku),
          commands: o.commands.map(ku)
        };
      }
      async function xu(e, t) {
        const r = yu(e),
          n = new cu(r),
          s = await n.discoverComponents({
            manifest: t
          }),
          [o, i, a, c] = await Promise.all([Eu(r, s.skills, e), Tu(r, s.agents, e), Pu(r, s.commands, e), Cu(r, s.rules, e)]);
        return {
          skills: o,
          agents: i,
          commands: a,
          rules: c
        };
      }