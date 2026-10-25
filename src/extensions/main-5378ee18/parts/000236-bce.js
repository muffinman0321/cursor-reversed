function bce() {
        if (yce) return wce;
        yce = 1;
        const e = Vle(),
          t = Kle(),
          r = fce(),
          n = Object.prototype.toString,
          o = Object.prototype.hasOwnProperty,
          s = 65279,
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
          l = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
        function c(r) {
          let n, o;
          const s = r.toString(16).toUpperCase();
          if (r <= 255) n = "x", o = 2;else if (r <= 65535) n = "u", o = 4;else {
            if (!(r <= 4294967295)) throw new t("code point within a string may not be greater than 0xFFFFFFFF");
            n = "U", o = 8;
          }
          return "\\" + n + e.repeat("0", o - s.length) + s;
        }
        function u(t) {
          this.schema = t.schema || r, this.indent = Math.max(1, t.indent || 2), this.noArrayIndent = t.noArrayIndent || !1, this.skipInvalid = t.skipInvalid || !1, this.flowLevel = e.isNothing(t.flowLevel) ? -1 : t.flowLevel, this.styleMap = function (e, t) {
            if (null === t) return {};
            const r = {},
              n = Object.keys(t);
            for (let s = 0, i = n.length; s < i; s += 1) {
              let i = n[s],
                a = String(t[i]);
              "!!" === i.slice(0, 2) && (i = "tag:yaml.org,2002:" + i.slice(2));
              const l = e.compiledTypeMap.fallback[i];
              l && o.call(l.styleAliases, a) && (a = l.styleAliases[a]), r[i] = a;
            }
            return r;
          }(this.schema, t.styles || null), this.sortKeys = t.sortKeys || !1, this.lineWidth = t.lineWidth || 80, this.noRefs = t.noRefs || !1, this.noCompatMode = t.noCompatMode || !1, this.condenseFlow = t.condenseFlow || !1, this.quotingType = '"' === t.quotingType ? 2 : 1, this.forceQuotes = t.forceQuotes || !1, this.replacer = "function" == typeof t.replacer ? t.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
        }
        function d(t, r) {
          const n = e.repeat(" ", r);
          let o = 0,
            s = "";
          const i = t.length;
          for (; o < i;) {
            let e;
            const r = t.indexOf("\n", o);
            -1 === r ? (e = t.slice(o), o = i) : (e = t.slice(o, r + 1), o = r + 1), e.length && "\n" !== e && (s += n), s += e;
          }
          return s;
        }
        function p(t, r) {
          return "\n" + e.repeat(" ", t.indent * r);
        }
        function h(e) {
          return 32 === e || 9 === e;
        }
        function m(e) {
          return e >= 32 && e <= 126 || e >= 161 && e <= 55295 && 8232 !== e && 8233 !== e || e >= 57344 && e <= 65533 && e !== s || e >= 65536 && e <= 1114111;
        }
        function f(e) {
          return m(e) && e !== s && 13 !== e && 10 !== e;
        }
        function g(e, t, r) {
          const n = f(e),
            o = n && !h(e);
          return (r ? n : n && 44 !== e && 91 !== e && 93 !== e && 123 !== e && 125 !== e) && 35 !== e && !(58 === t && !o) || f(t) && !h(t) && 35 === e || 58 === t && o;
        }
        function y(e, t) {
          const r = e.charCodeAt(t);
          let n;
          return r >= 55296 && r <= 56319 && t + 1 < e.length && (n = e.charCodeAt(t + 1), n >= 56320 && n <= 57343) ? 1024 * (r - 55296) + n - 56320 + 65536 : r;
        }
        function v(e) {
          return /^\n* /.test(e);
        }
        function w(e, t, r, n, o, i, a, l) {
          let c,
            u = 0,
            d = null,
            p = !1,
            f = !1;
          const w = -1 !== n;
          let b = -1,
            _ = m(S = y(e, 0)) && S !== s && !h(S) && 45 !== S && 63 !== S && 58 !== S && 44 !== S && 91 !== S && 93 !== S && 123 !== S && 125 !== S && 35 !== S && 38 !== S && 42 !== S && 33 !== S && 124 !== S && 61 !== S && 62 !== S && 39 !== S && 34 !== S && 37 !== S && 64 !== S && 96 !== S && function (e) {
              return !h(e) && 58 !== e;
            }(y(e, e.length - 1));
          var S;
          if (t || a) for (c = 0; c < e.length; u >= 65536 ? c += 2 : c++) {
            if (u = y(e, c), !m(u)) return 5;
            _ = _ && g(u, d, l), d = u;
          } else {
            for (c = 0; c < e.length; u >= 65536 ? c += 2 : c++) {
              if (u = y(e, c), 10 === u) p = !0, w && (f = f || c - b - 1 > n && " " !== e[b + 1], b = c);else if (!m(u)) return 5;
              _ = _ && g(u, d, l), d = u;
            }
            f = f || w && c - b - 1 > n && " " !== e[b + 1];
          }
          return p || f ? r > 9 && v(e) ? 5 : a ? 2 === i ? 5 : 2 : f ? 4 : 3 : !_ || a || o(e) ? 2 === i ? 5 : 2 : 1;
        }
        function b(e, r, n, o, s) {
          e.dump = function () {
            if (0 === r.length) return 2 === e.quotingType ? '""' : "''";
            if (!e.noCompatMode && (-1 !== a.indexOf(r) || l.test(r))) return 2 === e.quotingType ? '"' + r + '"' : "'" + r + "'";
            const u = e.indent * Math.max(1, n),
              p = -1 === e.lineWidth ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - u),
              h = o || e.flowLevel > -1 && n >= e.flowLevel;
            switch (w(r, h, e.indent, p, (function (t) {
              return function (e, t) {
                for (let r = 0, n = e.implicitTypes.length; r < n; r += 1) if (e.implicitTypes[r].resolve(t)) return !0;
                return !1;
              }(e, t);
            }), e.quotingType, e.forceQuotes && !o, s)) {
              case 1:
                return r;
              case 2:
                return "'" + r.replace(/'/g, "''") + "'";
              case 3:
                return "|" + _(r, e.indent) + S(d(r, u));
              case 4:
                return ">" + _(r, e.indent) + S(d(function (e, t) {
                  const r = /(\n+)([^\n]*)/g;
                  let n,
                    o,
                    s = function () {
                      let n = e.indexOf("\n");
                      return n = -1 !== n ? n : e.length, r.lastIndex = n, x(e.slice(0, n), t);
                    }(),
                    i = "\n" === e[0] || " " === e[0];
                  for (; o = r.exec(e);) {
                    const e = o[1],
                      r = o[2];
                    n = " " === r[0], s += e + (i || n || "" === r ? "" : "\n") + x(r, t), i = n;
                  }
                  return s;
                }(r, p), u));
              case 5:
                return '"' + function (e) {
                  let t = "",
                    r = 0;
                  for (let n = 0; n < e.length; r >= 65536 ? n += 2 : n++) {
                    r = y(e, n);
                    const o = i[r];
                    !o && m(r) ? (t += e[n], r >= 65536 && (t += e[n + 1])) : t += o || c(r);
                  }
                  return t;
                }(r) + '"';
              default:
                throw new t("impossible error: invalid scalar style");
            }
          }();
        }
        function _(e, t) {
          const r = v(e) ? String(t) : "",
            n = "\n" === e[e.length - 1];
          return r + (n && ("\n" === e[e.length - 2] || "\n" === e) ? "+" : n ? "" : "-") + "\n";
        }
        function S(e) {
          return "\n" === e[e.length - 1] ? e.slice(0, -1) : e;
        }
        function x(e, t) {
          if ("" === e || " " === e[0]) return e;
          const r = / [^ ]/g;
          let n,
            o,
            s = 0,
            i = 0,
            a = 0,
            l = "";
          for (; n = r.exec(e);) a = n.index, a - s > t && (o = i > s ? i : a, l += "\n" + e.slice(s, o), s = o + 1), i = a;
          return l += "\n", e.length - s > t && i > s ? l += e.slice(s, i) + "\n" + e.slice(i + 1) : l += e.slice(s), l.slice(1);
        }
        function k(e, t, r, n) {
          let o = "";
          const s = e.tag;
          for (let s = 0, i = r.length; s < i; s += 1) {
            let i = r[s];
            e.replacer && (i = e.replacer.call(r, String(s), i)), (E(e, t + 1, i, !0, !0, !1, !0) || void 0 === i && E(e, t + 1, null, !0, !0, !1, !0)) && (n && "" === o || (o += p(e, t)), e.dump && 10 === e.dump.charCodeAt(0) ? o += "-" : o += "- ", o += e.dump);
          }
          e.tag = s, e.dump = o || "[]";
        }
        function T(e, r, s) {
          const i = s ? e.explicitTypes : e.implicitTypes;
          for (let a = 0, l = i.length; a < l; a += 1) {
            const l = i[a];
            if ((l.instanceOf || l.predicate) && (!l.instanceOf || "object" == typeof r && r instanceof l.instanceOf) && (!l.predicate || l.predicate(r))) {
              if (s ? l.multi && l.representName ? e.tag = l.representName(r) : e.tag = l.tag : e.tag = "?", l.represent) {
                const s = e.styleMap[l.tag] || l.defaultStyle;
                let i;
                if ("[object Function]" === n.call(l.represent)) i = l.represent(r, s);else {
                  if (!o.call(l.represent, s)) throw new t("!<" + l.tag + '> tag resolver accepts not "' + s + '" style');
                  i = l.represent[s](r, s);
                }
                e.dump = i;
              }
              return !0;
            }
          }
          return !1;
        }
        function E(e, r, o, s, i, a, l) {
          e.tag = null, e.dump = o, T(e, o, !1) || T(e, o, !0);
          const c = n.call(e.dump),
            u = s;
          s && (s = e.flowLevel < 0 || e.flowLevel > r);
          const d = "[object Object]" === c || "[object Array]" === c;
          let h, m;
          if (d && (h = e.duplicates.indexOf(o), m = -1 !== h), (null !== e.tag && "?" !== e.tag || m || 2 !== e.indent && r > 0) && (i = !1), m && e.usedDuplicates[h]) e.dump = "*ref_" + h;else {
            if (d && m && !e.usedDuplicates[h] && (e.usedDuplicates[h] = !0), "[object Object]" === c) s && 0 !== Object.keys(e.dump).length ? (!function (e, r, n, o) {
              let s = "";
              const i = e.tag,
                a = Object.keys(n);
              if (!0 === e.sortKeys) a.sort();else if ("function" == typeof e.sortKeys) a.sort(e.sortKeys);else if (e.sortKeys) throw new t("sortKeys must be a boolean or a function");
              for (let t = 0, i = a.length; t < i; t += 1) {
                let i = "";
                o && "" === s || (i += p(e, r));
                const l = a[t];
                let c = n[l];
                if (e.replacer && (c = e.replacer.call(n, l, c)), !E(e, r + 1, l, !0, !0, !0)) continue;
                const u = null !== e.tag && "?" !== e.tag || e.dump && e.dump.length > 1024;
                u && (e.dump && 10 === e.dump.charCodeAt(0) ? i += "?" : i += "? "), i += e.dump, u && (i += p(e, r)), E(e, r + 1, c, !0, u) && (e.dump && 10 === e.dump.charCodeAt(0) ? i += ":" : i += ": ", i += e.dump, s += i);
              }
              e.tag = i, e.dump = s || "{}";
            }(e, r, e.dump, i), m && (e.dump = "&ref_" + h + e.dump)) : (!function (e, t, r) {
              let n = "";
              const o = e.tag,
                s = Object.keys(r);
              for (let o = 0, i = s.length; o < i; o += 1) {
                let i = "";
                "" !== n && (i += ", "), e.condenseFlow && (i += '"');
                const a = s[o];
                let l = r[a];
                e.replacer && (l = e.replacer.call(r, a, l)), E(e, t, a, !1, !1) && (e.dump.length > 1024 && (i += "? "), i += e.dump + (e.condenseFlow ? '"' : "") + ":" + (e.condenseFlow ? "" : " "), E(e, t, l, !1, !1) && (i += e.dump, n += i));
              }
              e.tag = o, e.dump = "{" + n + "}";
            }(e, r, e.dump), m && (e.dump = "&ref_" + h + " " + e.dump));else if ("[object Array]" === c) s && 0 !== e.dump.length ? (e.noArrayIndent && !l && r > 0 ? k(e, r - 1, e.dump, i) : k(e, r, e.dump, i), m && (e.dump = "&ref_" + h + e.dump)) : (!function (e, t, r) {
              let n = "";
              const o = e.tag;
              for (let o = 0, s = r.length; o < s; o += 1) {
                let s = r[o];
                e.replacer && (s = e.replacer.call(r, String(o), s)), (E(e, t, s, !1, !1) || void 0 === s && E(e, t, null, !1, !1)) && ("" !== n && (n += "," + (e.condenseFlow ? "" : " ")), n += e.dump);
              }
              e.tag = o, e.dump = "[" + n + "]";
            }(e, r, e.dump), m && (e.dump = "&ref_" + h + " " + e.dump));else {
              if ("[object String]" !== c) {
                if ("[object Undefined]" === c) return !1;
                if (e.skipInvalid) return !1;
                throw new t("unacceptable kind of an object to dump " + c);
              }
              "?" !== e.tag && b(e, e.dump, r, a, u);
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
          I(e, r, n);
          const o = n.length;
          for (let e = 0; e < o; e += 1) t.duplicates.push(r[n[e]]);
          t.usedDuplicates = new Array(o);
        }
        function I(e, t, r) {
          if (null !== e && "object" == typeof e) {
            const n = t.indexOf(e);
            if (-1 !== n) -1 === r.indexOf(n) && r.push(n);else if (t.push(e), Array.isArray(e)) for (let n = 0, o = e.length; n < o; n += 1) I(e[n], t, r);else {
              const n = Object.keys(e);
              for (let o = 0, s = n.length; o < s; o += 1) I(e[n[o]], t, r);
            }
          }
        }
        return wce.dump = function (e, t) {
          const r = new u(t = t || {});
          r.noRefs || C(e, r);
          let n = e;
          return r.replacer && (n = r.replacer.call({
            "": n
          }, "", n)), E(r, 0, n, !0, !0) ? r.dump + "\n" : "";
        }, wce;
      }
      var _ce = function () {
        if (vce) return Wle;
        vce = 1;
        const e = gce(),
          t = bce();
        function r(e, t) {
          return function () {
            throw new Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
          };
        }
        return Wle.Type = Zle(), Wle.Schema = Xle(), Wle.FAILSAFE_SCHEMA = rce(), Wle.JSON_SCHEMA = ace(), Wle.CORE_SCHEMA = lce(), Wle.DEFAULT_SCHEMA = fce(), Wle.load = e.load, Wle.loadAll = e.loadAll, Wle.dump = t.dump, Wle.YAMLException = Kle(), Wle.types = {
          binary: dce(),
          float: ice(),
          map: tce(),
          null: nce(),
          pairs: hce(),
          set: mce(),
          timestamp: cce(),
          bool: oce(),
          int: sce(),
          merge: uce(),
          omap: pce(),
          seq: ece(),
          str: Qle()
        }, Wle.safeLoad = r("safeLoad", "load"), Wle.safeLoadAll = r("safeLoadAll", "loadAll"), Wle.safeDump = r("safeDump", "dump"), Wle;
      }();
      const Sce = tle(_ce),
        {
          Type: xce,
          Schema: kce,
          FAILSAFE_SCHEMA: Tce,
          JSON_SCHEMA: Ece,
          CORE_SCHEMA: Cce,
          DEFAULT_SCHEMA: Ice,
          load: Ace,
          loadAll: Pce,
          dump: Mce,
          YAMLException: Rce,
          types: Oce,
          safeLoad: Dce,
          safeLoadAll: Nce,
          safeDump: Fce
        } = Sce;
      const Lce = [".md", ".mdc", ".markdown"];
      Error;
      (0, xn.join)((0, Sn.homedir)(), ".claude", "plugins", "marketplaces");
      const Uce = ys.Ik({
          path: ys.Yj(),
          name: ys.Yj().optional(),
          description: ys.Yj().optional(),
          globs: ys.YO(ys.Yj()).optional(),
          alwaysApply: ys.zM().optional(),
          content: ys.Yj(),
          environments: ys.YO(ys.Yj()).optional(),
          disabledEnvironments: ys.YO(ys.Yj()).optional()
        }),
        Bce = Uce.extend({
          name: ys.Yj()
        }),
        $ce = ys.Ik({
          path: ys.Yj(),
          name: ys.Yj(),
          description: ys.Yj().optional(),
          tools: ys.YO(ys.Yj()).optional(),
          model: ys.Yj().optional(),
          prompt: ys.Yj(),
          permissionMode: ys.k5(["default", "readonly"]).optional()
        }),
        qce = ys.Ik({
          path: ys.Yj(),
          name: ys.Yj(),
          description: ys.Yj().optional(),
          argumentHint: ys.Yj().optional(),
          content: ys.Yj()
        }),
        jce = ys.Ie(e => "object" == typeof e && null !== e && "object" == typeof e.hooks && null !== e.hooks),
        Jce = ys.Ik({
          config: jce,
          sourcePath: ys.Yj().optional()
        }),
        zce = ys.Ie(e => "object" == typeof e && null !== e);
      ys.Ik({
        schemaVersion: ys.ai().int(),
        displayName: ys.Yj().optional(),
        description: ys.Yj().optional(),
        authorName: ys.Yj().optional(),
        skills: ys.YO(Uce),
        rules: ys.YO(Bce),
        agents: ys.YO($ce),
        commands: ys.YO(qce),
        mcpConfig: _ee.extend({
          mcpServerSourcePaths: ys.g1(ys.Yj(), ys.Yj()).optional()
        }).optional(),
        hooks: Jce.optional(),
        hooksError: ys.Yj().optional(),
        capabilities: ys.YO(ys.Yj()),
        variablesSchema: zce.optional()
      });
      Error;
      Error;
      (0, U8.debuglog)("agent-skills-catalog-cache");
      const Hce = {
          configDir: ".cursor",
          subdir: "skills-cursor",
          thirdParty: !1,
          builtin: !0
        },
        Wce = [{
          configDir: ".cursor",
          subdir: "skills",
          thirdParty: !1,
          builtin: !1
        }, {
          configDir: ".claude",
          subdir: "skills",
          thirdParty: !0,
          builtin: !1
        }, {
          configDir: ".codex",
          subdir: "skills",
          thirdParty: !0,
          builtin: !1
        }, {
          configDir: ".grok",
          subdir: "skills",
          thirdParty: !0,
          builtin: !1
        }, {
          configDir: ".agents",
          subdir: "skills",
          thirdParty: !1,
          builtin: !1
        }, Hce];
      new Set(Wce.map(e => e.configDir)), new Set(["imagegen", "openai-docs", "opneai-docs", "plugin-creator", "skill-creator", "skill-installer"]);
      function Gce(e) {
        return Wce.filter(t => !t.builtin && (e || !t.thirdParty));
      }
      function Yce(e, t) {
        return Gce(t).map(t => ({
          dirPath: (0, xn.join)(e, t.configDir, t.subdir),
          scope: "project",
          source: "workspace"
        }));
      }
      "function" == typeof SuppressedError && SuppressedError;
      function Vce(e) {
        return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }
      Wce.map(({
        configDir: e,
        subdir: t,
        thirdParty: r
      }) => ({
        pattern: new RegExp(`[/\\\\]${Vce(e)}[/\\\\]${Vce(t)}[/\\\\]`, "i"),
        requiresThirdParty: r
      })), new Set(["AGENTS.md", "CLAUDE.md", "CLAUDE.local.md"]);
      new Set(["node_modules", "__pycache__", "dist", "build"]);
      const Kce = {
        agentStoreSkillsDirs: [],
        userHomeDirectory: ""
      };
      function Zce(e) {
        const t = e.replace(/\\/g, "/");
        return t.endsWith("/") ? t.slice(0, -1) : t;
      }
      function Xce(e, t) {
        const r = Zce(t.userHomeDirectory),
          n = e.replace(/\\/g, "/");
        if (r.length > 0) for (const e of t.agentStoreSkillsDirs) {
          const t = Zce(e);
          if (t.length > 0 && n.startsWith(`${t}/`)) return {
            key: `${r}::skills/${n.slice(t.length + 1)}`,
            inAgentStore: !0
          };
        }
        return {
          key: Qce(e),
          inAgentStore: !1
        };
      }
      function Qce(e) {
        const t = e.replace(/\\/g, "/"),
          r = t.toLowerCase(),
          n = r.indexOf("/.cursor/"),
          o = r.indexOf("/.claude/"),
          s = r.indexOf("/.codex/"),
          i = r.indexOf("/.grok/"),
          a = r.indexOf("/.agents/");
        if (-1 !== n) {
          return `${t.slice(0, n)}::${t.slice(n + 9)}`;
        }
        if (-1 !== o) {
          return `${t.slice(0, o)}::${t.slice(o + 9)}`;
        }
        if (-1 !== s) {
          return `${t.slice(0, s)}::${t.slice(s + 8)}`;
        }
        if (-1 !== i) {
          return `${t.slice(0, i)}::${t.slice(i + 7)}`;
        }
        if (-1 !== a) {
          return `${t.slice(0, a)}::${t.slice(a + 9)}`;
        }
        return e;
      }
      function eue(e, t) {
        const r = new Map(),
          n = [];
        for (const o of e) {
          const {
              key: e,
              inAgentStore: s
            } = Xce(o.fullPath, t),
            i = r.get(e);
          void 0 !== i ? s && !n[i].inAgentStore && (n[i] = {
            item: o,
            inAgentStore: s
          }) : (r.set(e, n.length), n.push({
            item: o,
            inAgentStore: s
          }));
        }
        return n.map(e => e.item);
      }
      var tue = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        rue = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      (0, dt.h)("local-exec:cursor-rules");
      (0, U8.debuglog)("cursor-rules-service");
      class nue {
        constructor(e, t) {
          this.cursorRulesServices = e, this.getAgentStoreSkillsContext = t, this.onChangeCallbacks = new Set();
        }
        async getAllCursorRules(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = tue(t, (0, ph.VI)(e.withName("MergedCursorRulesService.getAllCursorRules")), !1),
              n = this.cursorRulesServices.map(e => e.getAllCursorRules(r.ctx).catch(e => ((0, U8.debuglog)("Failed to load cursor rules from service:", e), []))),
              o = await Promise.all(n);
            return eue(o.flat(), this.getAgentStoreSkillsContext());
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            rue(t);
          }
        }
        reload(e) {
          for (const t of this.cursorRulesServices) t.reload(e);
        }
        scheduleDidChangeRules() {
          void 0 === this.changeTimer && (this.changeTimer = setTimeout(() => {
            this.changeTimer = void 0;
            for (const e of Array.from(this.onChangeCallbacks)) e();
          }, nue.CHANGE_COALESCE_MS));
        }
        ensureChangeListenersRegistered() {
          void 0 === this.disposeChangeListeners && (this.disposeChangeListeners = this.cursorRulesServices.map(e => e.onDidChangeRules(() => this.scheduleDidChangeRules())));
        }
        disposeChangeListenersIfUnused() {
          if (!(this.onChangeCallbacks.size > 0 || void 0 === this.disposeChangeListeners)) {
            for (const e of this.disposeChangeListeners) e();
            this.disposeChangeListeners = void 0, void 0 !== this.changeTimer && (clearTimeout(this.changeTimer), this.changeTimer = void 0);
          }
        }
        onDidChangeRules(e) {
          return this.onChangeCallbacks.add(e), this.ensureChangeListenersRegistered(), () => {
            this.onChangeCallbacks.delete(e), this.disposeChangeListenersIfUnused();
          };
        }
        dispose() {
          if (void 0 !== this.changeTimer && (clearTimeout(this.changeTimer), this.changeTimer = void 0), this.onChangeCallbacks.clear(), void 0 !== this.disposeChangeListeners) {
            for (const e of this.disposeChangeListeners) e();
            this.disposeChangeListeners = void 0;
          }
          for (const e of this.cursorRulesServices) e.dispose && e.dispose();
        }
      }
      nue.CHANGE_COALESCE_MS = 1e3;
      (0, U8.debuglog)("local-subagents");
      new Set(["claude-code-tutor"]);
      require("node:readline");
      Error;
      require("node:timers/promises");
      var oue = r(73015);
      const sue = 3e4,
        iue = p.execFile;
      function aue(e, t, r) {
        return new Promise((n, o) => {
          r?.signal?.throwIfAborted();
          const s = {
            timeout: r?.timeoutMs ?? sue,
            env: r?.env ? {
              ...process.env,
              ...r.env
            } : void 0,
            signal: r?.signal
          };
          (0, oue.D9)(iue, e, t.map(String), {
            ...s,
            encoding: "utf8"
          }, (e, t) => {
            e ? o(e) : n(t);
          });
        });
      }
      J.w3.UNSPECIFIED, J.w3.LEFT, J.w3.MIDDLE, J.w3.RIGHT, J.w3.BACK, J.w3.FORWARD, J.Dh.UNSPECIFIED, J.Dh.UP, J.Dh.DOWN, J.Dh.LEFT, J.Dh.RIGHT;
      const lue = (0, U8.promisify)(p.execFile),
        cue = lue;
      function uue(e) {
        let t, r, n;
        for (const o of e.split("\n")) if (o.includes("*")) {
          const e = o.trim().match(/^(\d+)x(\d+)/);
          e && (t = parseInt(e[1], 10), r = parseInt(e[2], 10));
          const s = o.match(/(\d+(?:\.\d+)?)\*(?:\+)?/);
          if (s) {
            const e = parseFloat(s[1]);
            e > 0 && e <= 500 && (n = Math.round(e));
          }
          if (t && r) break;
        }
        if (!t || !r) {
          const n = e.match(/current\s+(\d+)\s*x\s*(\d+)/i);
          n && (t = parseInt(n[1], 10), r = parseInt(n[2], 10));
        }
        if (!t || !r) throw new Error(`Could not detect display resolution from xrandr output.\nExpected a line with '*' indicating active mode, or 'current WxH'.\nxrandr output:\n${e}`);
        return n || (n = 60), {
          width: t,
          height: r,
          refreshRate: n
        };
      }
      function due(e, t, r, n) {
        const o = function (e = {}) {
          const t = e.displayWidth ?? 1920,
            r = e.displayHeight ?? 1200,
            n = e.apiWidth ?? 1280;
          return {
            width: n,
            height: Math.round(n * r / t)
          };
        }({
          displayWidth: e,
          displayHeight: t,
          apiWidth: r
        });
        return {
          display: {
            width: e,
            height: t
          },
          api: {
            width: o.width,
            height: n ?? o.height
          }
        };
      }
      async function pue(e) {
        const {
            stdout: t
          } = await (0, oue.D9)(cue, "xrandr", ["--display", e], {
            timeout: 5e3,
            encoding: "utf8"
          }),
          r = uue(t);
        return {
          display: r,
          resolution: due(r.width, r.height),
          resolutionString: `${r.width}x${r.height}`
        };
      }
      J.w3.UNSPECIFIED, J.w3.LEFT, J.w3.MIDDLE, J.w3.RIGHT, J.w3.BACK, J.w3.FORWARD, J.Dh.UNSPECIFIED, J.Dh.UP, J.Dh.DOWN, J.Dh.LEFT, J.Dh.RIGHT;
      J.Z8.NATIVE_X11, J.Z8.XDOTOOL, (0, et.v5)("computer_use.session.duration_ms", {
        description: "Duration of computer-use session in milliseconds"
      }), (0, et.v5)("computer_use.session.action_count", {
        description: "Number of actions executed in a computer-use session"
      }), (0, et.Pu)("computer_use.session.result", {
        description: "Result status of computer-use session",
        labelNames: ["outcome"]
      }), (0, et.Pu)("computer_use.session.action_kind", {
        description: "Requested computer-use actions by bounded kind",
        labelNames: ["kind"]
      }), (0, dt.h)("computer-use");
      Error;
      (0, et.Pu)("computer_use.desktop_lease.check", {
        description: "Desktop lease action-gate outcomes",
        labelNames: ["outcome", "reason"]
      });
      const hue = "agent.v1.";
      H.HL;
      var mue = (0, H.QT)(M.proto3, hue, "CursorType", [[0, "UNSPECIFIED"], [1, "ARROW"], [2, "POINTER"], [3, "TEXT"], [4, "WAIT"], [5, "CROSSHAIR"], [6, "MOVE"], [7, "RESIZE_NS"], [8, "RESIZE_EW"], [9, "RESIZE_NWSE"], [10, "RESIZE_NESW"], [11, "NOT_ALLOWED"], [12, "GRAB"], [13, "GRABBING"]], 1);
      M.proto3, M.proto3, M.proto3, M.proto3;
      class fue {
        constructor(e) {
          this.config = e;
          const t = e.display.width / e.display.height,
            r = e.api.width / e.api.height;
          if (Math.abs(t - r) > .02) throw new Error(`Aspect ratio mismatch: display=${t.toFixed(3)}, api=${r.toFixed(3)}`);
          this.xScaleUp = e.display.width / e.api.width, this.yScaleUp = e.display.height / e.api.height, this.xScaleDown = e.api.width / e.display.width, this.yScaleDown = e.api.height / e.display.height;
        }
        apiToDisplay(e, t) {
          return {
            x: Math.round(e * this.xScaleUp),
            y: Math.round(t * this.yScaleUp)
          };
        }
        displayToApi(e, t) {
          return {
            x: Math.round(e * this.xScaleDown),
            y: Math.round(t * this.yScaleDown)
          };
        }
        get apiWidth() {
          return this.config.api.width;
        }
        get apiHeight() {
          return this.config.api.height;
        }
        get displayWidth() {
          return this.config.display.width;
        }
        get displayHeight() {
          return this.config.display.height;
        }
      }
      const gue = {
        left_ptr: mue.ARROW,
        arrow: mue.ARROW,
        default: mue.ARROW,
        top_left_arrow: mue.ARROW,
        hand: mue.POINTER,
        hand1: mue.POINTER,
        hand2: mue.POINTER,
        pointer: mue.POINTER,
        pointing_hand: mue.POINTER,
        xterm: mue.TEXT,
        ibeam: mue.TEXT,
        text: mue.TEXT,
        watch: mue.WAIT,
        wait: mue.WAIT,
        progress: mue.WAIT,
        left_ptr_watch: mue.WAIT,
        crosshair: mue.CROSSHAIR,
        cross: mue.CROSSHAIR,
        tcross: mue.CROSSHAIR,
        move: mue.MOVE,
        fleur: mue.MOVE,
        size_all: mue.MOVE,
        sb_v_double_arrow: mue.RESIZE_NS,
        v_double_arrow: mue.RESIZE_NS,
        ns_resize: mue.RESIZE_NS,
        row_resize: mue.RESIZE_NS,
        top_side: mue.RESIZE_NS,
        bottom_side: mue.RESIZE_NS,
        sb_h_double_arrow: mue.RESIZE_EW,
        h_double_arrow: mue.RESIZE_EW,
        ew_resize: mue.RESIZE_EW,
        col_resize: mue.RESIZE_EW,
        left_side: mue.RESIZE_EW,
        right_side: mue.RESIZE_EW,
        top_left_corner: mue.RESIZE_NWSE,
        bottom_right_corner: mue.RESIZE_NWSE,
        nwse_resize: mue.RESIZE_NWSE,
        size_fdiag: mue.RESIZE_NWSE,
        top_right_corner: mue.RESIZE_NESW,
        bottom_left_corner: mue.RESIZE_NESW,
        nesw_resize: mue.RESIZE_NESW,
        size_bdiag: mue.RESIZE_NESW,
        not_allowed: mue.NOT_ALLOWED,
        no_drop: mue.NOT_ALLOWED,
        forbidden: mue.NOT_ALLOWED,
        circle: mue.NOT_ALLOWED,
        grab: mue.GRAB,
        openhand: mue.GRAB,
        grabbing: mue.GRABBING,
        closedhand: mue.GRABBING
      };