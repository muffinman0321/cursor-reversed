const ce = [{
        type: "workspace",
        pattern: "**/.cursor/*.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/*.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/.workspace-trusted"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/rules"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/rules/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/commands"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/commands/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/worktrees"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/worktrees/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/skills"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/skills/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/agents"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/agents/**"
      }, {
        type: "workspace",
        pattern: "**/.claude/*.json"
      }, {
        type: "workspace",
        pattern: "**/.claude/**/*.json"
      }, {
        type: "workspace",
        pattern: "**/.vscode/**"
      }, {
        type: "workspace",
        pattern: "**/.idea/**"
      }, {
        type: "workspace",
        pattern: "**/.venv/"
      }, {
        type: "workspace",
        pattern: "**/venv/"
      }, {
        type: "workspace",
        pattern: "**/*.code-workspace"
      }, {
        type: "workspace",
        pattern: "**/.cursorignore"
      }, {
        type: "workspace",
        pattern: "**/.workspace-trusted"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/cli.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/cli-config.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/mcp.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/mcp-approvals.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/permissions.json"
      }, {
        type: "git",
        pattern: "**/.git/hooks/**"
      }, {
        type: "git",
        pattern: "**/.git/config"
      }, {
        type: "git",
        pattern: "**/.git/config.worktree"
      }, {
        type: "git",
        pattern: "**/.git/info/attributes"
      }, {
        type: "git",
        pattern: "**/.git/commondir"
      }, {
        type: "git",
        pattern: "**/.git/worktrees/*/commondir"
      }, {
        type: "worktree",
        pattern: ".git"
      }, {
        type: "absolute",
        pattern: "/etc/ssl/cert.pem"
      }, {
        type: "absolute",
        pattern: "/etc/ssl/ca-bundle.pem"
      }, {
        type: "absolute",
        pattern: "/private/etc/ssl/cert.pem"
      }, {
        type: "absolute",
        pattern: "/etc/ssl/certs/ca-certificates.crt"
      }, {
        type: "absolute",
        pattern: "/etc/pki/tls/certs/ca-bundle.crt"
      }, {
        type: "absolute",
        pattern: "/etc/pki/ca-trust/extracted/pem/tls-ca-bundle.pem"
      }, {
        type: "home",
        pattern: ".cursor/sandbox-policies"
      }];
      ce.filter(e => "git" === e.type).map(e => e.pattern), ce.filter(e => "workspace" === e.type && e.pattern.startsWith("!") && !e.pattern.endsWith("/**")).map(e => e.pattern.replace(/^!(\*\*\/)?/, ""));
      function le(e) {
        const t = ce.filter(e => "workspace" === e.type).map(e => e.pattern);
        return {
          [e]: t
        };
      }
      function ue(e) {
        const t = ce.filter(e => "worktree" === e.type).map(e => e.pattern);
        return {
          [e]: t
        };
      }
      const de = [];
      function pe(e) {
        const t = function () {
            if (0 !== de.length) return {
              version: 1,
              deny: [...de]
            };
          }(),
          r = R.homedir(),
          n = [];
        for (const e of ce) switch (e.type) {
          case "workspace":
          case "git":
          case "worktree":
            break;
          case "absolute":
            n.push(e.pattern);
            break;
          case "home":
            r.length > 0 && n.push((0, w.join)(r, e.pattern));
            break;
          default:
            {
              const t = e.type;
              throw new Error(`Unknown entry type: ${t}`);
            }
        }
        return {
          type: "workspace_readwrite",
          additionalReadonlyPaths: n,
          writeProtectionMapping: le(e),
          ...(t && {
            networkPolicy: t
          }),
          networkPolicyStrict: !0
        };
      }
      let me = null,
        he = null;
      function fe() {
        return null === me && (me = ee({
          ignoreCase: !0
        }), me.add(ce.filter(e => "workspace" === e.type).map(e => e.pattern))), me;
      }
      function ge() {
        return null === he && (he = ee({
          ignoreCase: !0
        }), he.add(ce.filter(e => "git" === e.type).map(e => e.pattern))), he;
      }
      let ye = null;
      const we = new Map();
      async function ve(e) {
        const t = we.get(e);
        if (t) return t;
        const r = await (0, L.stat)((0, w.join)(e, ".git")).catch(() => null);
        if (!(r?.isFile() ?? !1)) {
          const t = {
            isWorktree: !1,
            gitDirParent: e
          };
          return we.set(e, t), t;
        }
        const n = await async function (e) {
            try {
              const t = await Z("git", ["rev-parse", "--git-common-dir"], {
                cwd: e
              });
              return (0, w.dirname)((0, w.resolve)(e, t.trim()));
            } catch {
              return null;
            }
          }(e),
          s = {
            isWorktree: !0,
            gitDirParent: n ?? e
          };
        return we.set(e, s), s;
      }
      const _e = "win32" === process.platform || "darwin" === process.platform;
      function be(e) {
        if (!e.endsWith(w.sep)) return e;
        const t = e.slice(0, -1);
        return "" === t || "win32" === process.platform && /^[a-zA-Z]:$/.test(t) ? e : t;
      }
      function Se(e) {
        return e.endsWith(w.sep) ? e : e + w.sep;
      }
      function ke(e, t) {
        const r = be(t);
        if (_e) {
          const t = e.toLowerCase(),
            n = r.toLowerCase();
          return t === n || t.startsWith(Se(n));
        }
        return e === r || e.startsWith(Se(r));
      }
      function xe(e, t) {
        const r = be(e);
        return _e ? (0, w.relative)(r.toLowerCase(), t.toLowerCase()).replace(/\\/g, "/") : (0, w.relative)(r, t).replace(/\\/g, "/");
      }
      async function Ee(e, t) {
        if (ke(e, t)) {
          const r = xe(t, e);
          if (fe().ignores(r)) return !0;
        }
        const {
          isWorktree: r,
          gitDirParent: n
        } = await ve(t);
        if (ke(e, n)) {
          const t = xe(n, e);
          if (ge().ignores(t)) return !0;
        }
        if (r && ke(e, t)) {
          if (".git" === xe(t, e)) return !0;
        }
        for (const t of function () {
          if (null !== ye) return ye;
          const e = R.homedir(),
            t = [];
          for (const r of ce) switch (r.type) {
            case "absolute":
              t.push(r.pattern);
              break;
            case "home":
              e.length > 0 && t.push((0, w.join)(e, r.pattern));
          }
          return ye = t, t;
        }()) if (ke(e, t)) return !0;
        return !1;
      }
      function Ie(e) {
        return void 0 !== e && ("allow" === e.default || void 0 !== e.allow && e.allow.length > 0);
      }
      function Te(e) {
        return void 0 !== e && "allow" === e.default;
      }
      function Ce() {
        return {
          version: 1,
          default: "deny"
        };
      }
      function Pe() {
        return {
          version: 1,
          default: "allow"
        };
      }
      var Ae = r(68388);
      function Re(e) {
        if (!e) return;
        const t = {
          version: 1
        };
        if ("allow" !== e.default && "deny" !== e.default || (t.default = e.default), Array.isArray(e.allow) && e.allow.length > 0 && (t.allow = e.allow.filter(e => "string" == typeof e)), Array.isArray(e.deny) && e.deny.length > 0 && (t.deny = e.deny.filter(e => "string" == typeof e)), e.logging) {
          const r = {};
          "string" == typeof e.logging.decisionLogPath && (r.decisionLogPath = e.logging.decisionLogPath), "jsonl" === e.logging.logFormat && (r.logFormat = "jsonl"), Object.keys(r).length > 0 && (t.logging = r);
        }
        return t;
      }
      function Me(e) {
        const t = e.type ?? "workspace_readwrite",
          r = {
            debugOutputDir: e.debugOutputDir,
            captureDenies: e.captureDenies,
            enableSharedBuildCache: e.enableSharedBuildCache
          };
        if ("insecure_none" === t) {
          return {
            type: "insecure_none",
            ...r
          };
        }
        let n;
        if (Array.isArray(e.additionalReadonlyPaths)) {
          const t = e.additionalReadonlyPaths;
          n = t.length > 0 ? t : void 0;
        }
        const s = {
          ...r,
          networkAccess: e.networkAccess,
          networkPolicy: Re(e.networkPolicy),
          networkPolicyStrict: e.networkPolicyStrict,
          additionalReadonlyPaths: n,
          readBoundary: e.readBoundary,
          additionalReadPaths: Array.isArray(e.additionalReadPaths) ? e.additionalReadPaths : void 0,
          disableTmpWrite: e.disableTmpWrite
        };
        if ("workspace_readonly" === t) {
          return {
            type: "workspace_readonly",
            ...s
          };
        }
        return {
          type: "workspace_readwrite",
          ...s,
          additionalReadwritePaths: e.additionalReadwritePaths
        };
      }
      async function Je(e, t) {
        try {
          const r = await (0, L.readFile)(e, "utf-8"),
            n = JSON.parse(r),
            s = function (e) {
              if ("object" != typeof e || null === e) return "Expected an object";
              const t = e;
              if (void 0 !== t.type) {
                const e = ["insecure_none", "workspace_readwrite", "workspace_readonly"];
                if ("string" != typeof t.type || !e.includes(t.type)) return `Invalid type: expected one of ${e.join(", ")}`;
              }
              const r = ["networkAccess", "networkPolicyStrict", "disableTmpWrite", "enableSharedBuildCache", "captureDenies"];
              for (const e of r) if (void 0 !== t[e] && "boolean" != typeof t[e]) return `Invalid ${e}: expected boolean`;
              const n = ["debugOutputDir"];
              for (const e of n) if (void 0 !== t[e] && "string" != typeof t[e]) return `Invalid ${e}: expected string`;
              const s = ["additionalReadwritePaths", "additionalReadonlyPaths", "additionalReadPaths"];
              for (const e of s) if (void 0 !== t[e]) {
                if (!Array.isArray(t[e])) return `Invalid ${e}: expected array`;
                if (!t[e].every(e => "string" == typeof e)) return `Invalid ${e}: expected array of strings`;
              }
              if (void 0 !== t.readBoundary && "system" !== t.readBoundary && "workspace" !== t.readBoundary) return 'Invalid readBoundary: expected "system" or "workspace"';
              if (void 0 !== t.networkPolicy) {
                if ("object" != typeof t.networkPolicy || null === t.networkPolicy) return "Invalid networkPolicy: expected object";
                const e = t.networkPolicy;
                if (void 0 !== e.default && "allow" !== e.default && "deny" !== e.default) return 'Invalid networkPolicy.default: expected "allow" or "deny"';
                if (void 0 !== e.allow && !Array.isArray(e.allow)) return "Invalid networkPolicy.allow: expected array";
                if (void 0 !== e.deny && !Array.isArray(e.deny)) return "Invalid networkPolicy.deny: expected array";
              }
            }(n);
          if (s) return {
            success: !1,
            error: `Invalid sandbox policy: ${s}`
          };
          let o = Me(n);
          return t && (o = Be(o, t)), {
            success: !0,
            policy: o
          };
        } catch (e) {
          return e instanceof Error ? "code" in e && "ENOENT" === e.code ? {
            success: !1,
            error: "File not found"
          } : e instanceof SyntaxError ? {
            success: !1,
            error: `Invalid JSON: ${e.message}`
          } : {
            success: !1,
            error: e.message
          } : {
            success: !1,
            error: "Unknown error"
          };
        }
      }
      async function Oe(e, t) {
        const r = await Je(e, t);
        if (r.success) return r.policy;
      }
      function Be(e, t) {
        if ("insecure_none" === e.type) return e;
        const r = e.additionalReadonlyPaths?.map(e => (0, Ae.o1)(e, t)),
          n = e.additionalReadPaths?.map(e => (0, Ae.o1)(e, t));
        if ("workspace_readonly" === e.type) return {
          ...e,
          additionalReadonlyPaths: r,
          additionalReadPaths: n
        };
        const s = e.additionalReadwritePaths?.map(e => (0, Ae.o1)(e, t));
        return {
          ...e,
          additionalReadonlyPaths: r,
          additionalReadPaths: n,
          additionalReadwritePaths: s
        };
      }
      var De = r(87199);
      function qe(e) {
        return e.teamAdmin?.type ?? e.perRepo?.type ?? e.perUser?.type ?? "insecure_none";
      }
      function Ne(...e) {
        return e.some(e => !0 === e);
      }
      function Fe(...e) {
        const t = e.filter(e => void 0 !== e);
        if (0 === t.length) return [];
        if (t.some(e => 0 === e.length)) return [];
        if (1 === t.length) return function (e) {
          const t = new Set(),
            r = [];
          for (const n of e) {
            const e = ze(n);
            t.has(e) || (t.add(e), r.push(n));
          }
          return r;
        }(t[0]).map(ze);
        let r = new Set(t[0].map(ze));
        for (let e = 1; e < t.length; e++) {
          const n = new Set(t[e].map(ze));
          r = new Set([...r].filter(e => n.has(e)));
        }
        return [...r];
      }
      function Ue(...e) {
        const t = new Set();
        for (const r of e) if (r) for (const e of r) t.add(ze(e));
        return [...t];
      }
      const Le = function ({
          defaultValue: e,
          rank: t
        }) {
          return {
            defaultValue: e,
            merge: (...r) => {
              const n = r.filter(e => void 0 !== e);
              return 0 === n.length ? e : n.reduce((e, r) => t[r] < t[e] ? r : e);
            }
          };
        }({
          defaultValue: "system",
          rank: {
            workspace: 0,
            system: 1
          }
        }),
        $e = {
          defaultValue: [],
          merge: (...e) => Fe(...e)
        };
      function je(...e) {
        return Le.merge(...e);
      }
      function Ge(...e) {
        return $e.merge(...e);
      }
      function ze(e) {
        const t = e.replace(/\\/g, "/").replace(/\/+$/, "");
        return "" === t ? "/" : /^[a-zA-Z]:$/.test(t) ? `${t}/` : t;
      }
      function We(...e) {
        const t = e.filter(e => void 0 !== e);
        if (0 === t.length) return;
        let r;
        for (const e of t) {
          if ("deny" === e.default) {
            r = "deny";
            break;
          }
          "allow" === e.default && void 0 === r && (r = "allow");
        }
        const n = new Set();
        for (const e of t) if (e.deny) for (const t of e.deny) n.add(t);
        const s = new Set();
        for (const e of t) if (e.allow) for (const t of e.allow) s.add(t);
        const o = s.size > 0 ? [...s] : void 0;
        let i;
        for (let e = t.length - 1; e >= 0; e--) if (void 0 !== t[e].logging) {
          i = t[e].logging;
          break;
        }
        const a = {
          version: 1
        };
        return void 0 !== r && (a.default = r), void 0 !== o && (a.allow = o), n.size > 0 && (a.deny = [...n]), void 0 !== i && (a.logging = i), void 0 !== a.default || void 0 !== a.allow && 0 !== a.allow.length || void 0 !== a.deny && 0 !== a.deny.length || void 0 !== a.logging ? a : void 0;
      }
      function He(...e) {
        const t = e.filter(e => void 0 !== e);
        if (0 === t.length) return;
        const r = {};
        for (const e of t) for (const [t, n] of Object.entries(e)) {
          const e = r[t];
          if (e) {
            const s = new Set(e);
            for (const e of n) s.has(e) && s.delete(e), s.add(e);
            r[t] = [...s];
          } else r[t] = [...n];
        }
        return 0 !== Object.keys(r).length ? r : void 0;
      }
      function Ke(...e) {
        for (let t = e.length - 1; t >= 0; t--) if (void 0 !== e[t]) return e[t];
      }
      async function Ve(e, t, r = {}) {
        if (!t) return {
          policy: {
            type: "insecure_none"
          }
        };
        if ((0, De.$f)(e)) return Ye(t, {
          workspaceDir: e
        });
        const n = r.stat ?? L.stat,
          s = r.spawnPromise ?? Z,
          o = await n((0, w.join)(e, ".git")).then(e => e, () => null),
          i = o?.isFile() ?? !1,
          a = null !== o;
        if ("workspace_readwrite" === qe(t)) {
          let r = e;
          if (i) {
            const n = await s("git", ["rev-parse", "--git-common-dir"], {
              cwd: e
            }).then(t => (0, w.resolve)(e, t.trim()), () => null);
            if (n) {
              r = (0, w.dirname)(n);
              const s = t.perRepo,
                o = s?.ignoreMapping;
              t = {
                ...t,
                perRepo: {
                  ...s,
                  type: "workspace_readwrite",
                  additionalReadwritePaths: [...(s?.additionalReadwritePaths ?? []), n],
                  ignoreMapping: o,
                  writeProtectionMapping: He(s?.writeProtectionMapping, ue(e))
                }
              };
            }
          }
          if (a) return Ye(t, {
            workspaceDir: e,
            gitDirParent: r
          });
        }
        return Ye(t, {
          workspaceDir: e
        });
      }
      function Ye(e, t) {
        const r = function (e) {
          const {
              perUser: t,
              perRepo: r,
              teamAdmin: n
            } = e,
            s = [t, r, n].filter(e => void 0 !== e);
          if (0 === s.length) return;
          const o = s[0].type;
          for (const e of s) if (e.type !== o) throw new Error(`Cannot merge policies of different types: found "${o}" and "${e.type}". All policies must be of the same type (all workspace_readwrite, all workspace_readonly, or all insecure_none).`);
          return o;
        }(e);
        if (void 0 === r) return Ze(e, t);
        switch (r) {
          case "workspace_readwrite":
            return Ze(e, t);
          case "workspace_readonly":
            return function (e, t) {
              const r = t?.debug,
                n = Qe(e, t),
                s = {
                  policy: Xe({
                    type: "workspace_readonly",
                    disableTmpWrite: n.disableTmpWrite,
                    networkPolicyStrict: n.networkPolicyStrict,
                    readBoundary: n.readBoundary,
                    additionalReadPaths: n.additionalReadPaths,
                    additionalReadonlyPaths: n.additionalReadonlyPaths,
                    networkPolicy: n.networkPolicy,
                    debugOutputDir: n.debugOutputDir,
                    captureDenies: n.captureDenies,
                    enableSharedBuildCache: n.enableSharedBuildCache,
                    ignoreMapping: n.ignoreMapping,
                    writeProtectionMapping: n.writeProtectionMapping
                  }, "workspace_readonly")
                };
              r && (s.debug = {
                fieldSources: n.fieldSources
              });
              return s;
            }(e, t);
          case "insecure_none":
            return function (e, t) {
              const {
                  perUser: r,
                  perRepo: n,
                  teamAdmin: s
                } = e,
                o = t?.debug,
                i = {},
                a = Ne(r?.allowlistEscalated, n?.allowlistEscalated, s?.allowlistEscalated),
                c = Ke(r?.debugOutputDir, n?.debugOutputDir, s?.debugOutputDir),
                l = Ne(r?.captureDenies, n?.captureDenies, s?.captureDenies),
                u = Ke(r?.enableSharedBuildCache, n?.enableSharedBuildCache, s?.enableSharedBuildCache),
                d = {
                  type: "insecure_none",
                  allowlistEscalated: a || void 0,
                  debugOutputDir: c,
                  captureDenies: l || void 0,
                  enableSharedBuildCache: u
                },
                p = Object.fromEntries(Object.entries(d).filter(([e, t]) => void 0 !== t));
              p.type = "insecure_none";
              const m = {
                policy: p
              };
              o && (m.debug = {
                fieldSources: i
              });
              return m;
            }(e, t);
          default:
            throw new Error(`Unknown policy type: ${r}`);
        }
      }
      function Qe(e, t) {
        const r = t?.debug,
          {
            perUser: n,
            perRepo: s,
            teamAdmin: o
          } = e,
          i = t?.workspaceDir ?? process.cwd(),
          a = pe(i),
          c = {},
          l = [n, s, o],
          u = ["perUser", "perRepo", "teamAdmin", "hardcoded"],
          d = (e, t) => {
            r && (c[e] = u[t] ?? "unknown");
          },
          p = Ne(n?.disableTmpWrite, s?.disableTmpWrite, o?.disableTmpWrite);
        for (let e = l.length - 1; e >= 0; e--) if (!0 === l[e]?.disableTmpWrite) {
          d("disableTmpWrite", e);
          break;
        }
        const m = Ne(n?.networkPolicyStrict, s?.networkPolicyStrict, o?.networkPolicyStrict, a.networkPolicyStrict);
        a.networkPolicyStrict && d("networkPolicyStrict", 3);
        const h = Ke(n?.readBoundary, s?.readBoundary, o?.readBoundary) ?? "system",
          f = Ke(n?.additionalReadPaths, s?.additionalReadPaths),
          g = !1 === o?.allowUserOverrideReadPaths ? Ue(o.additionalReadPaths) : Ue(f, o?.additionalReadPaths),
          y = "workspace" === h ? g : void 0,
          w = Ue(n?.additionalReadonlyPaths, s?.additionalReadonlyPaths, o?.additionalReadonlyPaths, a.additionalReadonlyPaths),
          v = w.length > 0 ? w : void 0;
        let _ = We(n?.networkPolicy, s?.networkPolicy, o?.networkPolicy, a.networkPolicy);
        const b = o?.networkPolicy?.allow;
        void 0 !== b && b.length > 0 && void 0 !== _ && (_ = {
          ..._,
          allow: [...b]
        }, r && (c["networkPolicy.allow"] = "teamAdmin (replace)"));
        const S = void 0 !== (k = _) ? k : {
          version: 1,
          default: "deny"
        };
        var k;
        const x = Ke(n?.debugOutputDir, s?.debugOutputDir, o?.debugOutputDir),
          E = Ne(n?.captureDenies, s?.captureDenies, o?.captureDenies),
          I = Ke(n?.enableSharedBuildCache, s?.enableSharedBuildCache, o?.enableSharedBuildCache),
          T = He(n?.ignoreMapping, s?.ignoreMapping, o?.ignoreMapping, a.ignoreMapping),
          C = function (e) {
            const t = ce.filter(e => "git" === e.type).map(e => e.pattern);
            return {
              [e]: t
            };
          }(t?.gitDirParent ?? i);
        return {
          disableTmpWrite: p || void 0,
          networkPolicyStrict: m,
          readBoundary: h,
          additionalReadPaths: y,
          additionalReadonlyPaths: v,
          networkPolicy: S,
          debugOutputDir: x,
          captureDenies: E || void 0,
          enableSharedBuildCache: I,
          ignoreMapping: T,
          writeProtectionMapping: He(n?.writeProtectionMapping, s?.writeProtectionMapping, o?.writeProtectionMapping, a.writeProtectionMapping, C),
          fieldSources: c
        };
      }
      function Xe(e, t) {
        const r = Object.fromEntries(Object.entries(e).filter(([e, t]) => void 0 !== t));
        return r.type = t, r;
      }
      function Ze(e, t) {
        const {
            perUser: r,
            perRepo: n,
            teamAdmin: s
          } = e,
          o = t?.debug,
          i = Qe(e, t),
          a = Ue(r?.additionalReadwritePaths, n?.additionalReadwritePaths, s?.additionalReadwritePaths),
          c = {
            policy: Xe({
              type: "workspace_readwrite",
              disableTmpWrite: i.disableTmpWrite,
              networkPolicyStrict: i.networkPolicyStrict,
              readBoundary: i.readBoundary,
              additionalReadPaths: i.additionalReadPaths,
              additionalReadwritePaths: a.length > 0 ? a : void 0,
              additionalReadonlyPaths: i.additionalReadonlyPaths,
              networkPolicy: i.networkPolicy,
              debugOutputDir: i.debugOutputDir,
              captureDenies: i.captureDenies,
              enableSharedBuildCache: i.enableSharedBuildCache,
              ignoreMapping: i.ignoreMapping,
              writeProtectionMapping: i.writeProtectionMapping
            }, "workspace_readwrite")
          };
        return o && (c.debug = {
          fieldSources: i.fieldSources
        }), c;
      }
      var et = r(73015),
        tt = r(37949),
        rt = r(33002);
      const nt = $.execFile,
        st = new WeakMap();
      async function ot(e) {
        const t = st.get(e);
        return t ? (r = t.pid, n = t.startTime, s = t.unrelatedPids, new Promise(e => {
          try {
            const t = new Date(),
              o = ["show", "--style", "ndjson", "--predicate", 'process=="kernel" AND eventMessage CONTAINS "Sandbox:" AND eventMessage contains "deny"', "--last", Math.ceil((t.getTime() - n.getTime()) / 1e3).toString()];
            (0, et.D9)(nt, "/usr/bin/log", o, (t, n) => {
              if (t) return void e([{
                raw: t.message
              }]);
              const o = n.split(/\r?\n/).filter(e => e.trim().length > 0),
                i = [];
              for (const e of o) try {
                const t = JSON.parse(e),
                  n = t?.eventMessage ?? "";
                if (!n || "string" != typeof n) continue;
                const o = /^Sandbox:\s+([^(]+)\((\d+)\)\s+([a-zA-Z-]+)\((\d+)\)\s+([^\s]+)\s+(.+)$/.exec(n);
                if (o) {
                  const [, e, a, c, l, u, d] = o,
                    p = Number(a);
                  i.push({
                    timestamp: t.timestamp,
                    processName: e.trim(),
                    pid: p,
                    decision: c.toLowerCase(),
                    decisionCode: Number(l),
                    operation: u,
                    target: d,
                    duplicateCount: 1,
                    raw: n,
                    relationship: it(p, r, s)
                  });
                  continue;
                }
                const a = /^(\d+) duplicate report for Sandbox: (.+)$/.exec(n);
                if (a) {
                  const e = Number(a[1]),
                    o = a[2],
                    c = /^([^(]+)\((\d+)\)\s+([a-zA-Z-]+)\((\d+)\)\s+([^\s]+)\s+(.+)$/.exec(o);
                  if (c) {
                    const [, o, a, l, u, d, p] = c,
                      m = Number(a);
                    i.push({
                      timestamp: t.timestamp,
                      processName: o.trim(),
                      pid: m,
                      decision: l.toLowerCase(),
                      decisionCode: Number(u),
                      operation: d,
                      target: p,
                      duplicateCount: e,
                      raw: n,
                      relationship: it(m, r, s)
                    });
                  } else i.push({
                    timestamp: t.timestamp,
                    duplicateCount: e,
                    raw: n
                  });
                  continue;
                }
                i.push({
                  timestamp: t.timestamp,
                  raw: n
                });
              } catch {}
              e(i);
            });
          } catch (t) {
            e([{
              raw: String(t)
            }]);
          }
        })) : (console.log("No sandbox metadata found on child process"), []);
        var r, n, s;
      }
      function it(e, t, r) {
        return e === t ? "related" : r?.has(e) ? "probably_unrelated" : "maybe_related";
      }
      let at = 0;
      function ct() {
        const e = function () {
          const e = process.env.CURSOR_SANDBOX_POLICY_DIR?.trim();
          return e ? w.resolve(e) : w.resolve(w.join(R.homedir(), ".cursor", "sandbox-policies"));
        }();
        A.mkdirSync(e, {
          recursive: !0,
          mode: 448
        });
        try {
          A.chmodSync(e, 448);
        } catch {}
        const t = Date.now();
        return t - at >= 9e5 && (at = t, function (e) {
          let t;
          try {
            t = A.readdirSync(e);
          } catch {
            return;
          }
          const r = Date.now();
          for (const n of t) {
            if (!n.startsWith("sandbox-policy-")) continue;
            const t = w.join(e, n);
            try {
              const e = A.statSync(t);
              if (!e.isFile()) continue;
              r - e.mtimeMs > 36e5 && A.unlinkSync(t);
            } catch {}
          }
        }(e)), e;
      }
      function lt(e) {
        const t = ct(),
          r = P.randomBytes(8).toString("hex"),
          n = w.join(t, `sandbox-policy-${r}`);
        return A.writeFileSync(n, e, {
          encoding: "utf-8",
          mode: 384
        }), n;
      }
      const ut = "darwin" === process.platform,
        dt = "linux" === process.platform,
        pt = (0, tt.h)("shell-exec:sandbox");
      function mt(e) {
        const t = ct();
        return e && 0 !== e.length ? e.includes(t) ? e : [...e, t] : [t];
      }
      let ht,
        ft = !0;
      function gt() {
        return ht;
      }
      function yt(e) {
        "linux" === process.platform && Object.assign(e, k(e));
      }
      let wt = null,
        vt = null,
        _t = null,
        bt = null;
      function St(e) {
        return {
          ...e,
          additionalReadonlyPaths: mt(e.additionalReadonlyPaths)
        };
      }
      function kt(e, t, r) {
        let n;
        e.ignoreMapping && (n = function (e, t, r, n) {
          return Mt(e, t, r, n);
        }(e.ignoreMapping, t, [], []));
        const s = function (e, t, r) {
            const n = e && e.length > 0 ? function (...e) {
                const t = {};
                for (const r of e) {
                  let e = !1;
                  try {
                    e = (0, A.existsSync)(r) && (0, A.statSync)(r).isDirectory();
                  } catch {}
                  if (e) t[r] || (t[r] = []), t[r].push("**");else {
                    const e = r.lastIndexOf("/"),
                      n = e > 0 ? r.slice(0, e) : "/",
                      s = e >= 0 ? r.slice(e + 1) : r;
                    t[n] || (t[n] = []), s ? t[n].push(s, `${s}/**`) : t[n].push("**");
                  }
                }
                return t;
              }(...e) : {},
              s = function (e, t = e => A.existsSync(e)) {
                if ((0, De.$f)(e)) return !0;
                let r = w.resolve(e);
                for (;;) {
                  try {
                    if (t(w.join(r, ".git"))) return !0;
                  } catch {}
                  const e = w.dirname(r);
                  if (e === r) return !1;
                  r = e;
                }
              }(r),
              o = !dt || s ? t ?? {} : {},
              i = {
                ...n
              };
            for (const [e, t] of Object.entries(o)) i[e] ? i[e] = [...i[e], ...t] : i[e] = t;
            if (0 === Object.keys(i).length) return;
            return Mt(i, r, [], []);
          }(e.additionalReadonlyPaths, e.writeProtectionMapping, t),
          o = (i = e.readBoundary, r?.workspaceReadEnabled ?? function () {
            const e = ft;
            return "function" == typeof e ? e() : e;
          }() ? i ?? "system" : "system");
        var i;
        const a = function (e = process.platform) {
            const t = [],
              r = new Set(),
              n = {};
            try {
              n.ripgrep = x();
            } catch {}
            for (const s of ae(e, R.homedir(), n)) r.has(s) || (r.add(s), t.push(s));
            return t;
          }(),
          c = "workspace" === o ? function (e) {
            const t = [],
              r = new Set();
            for (const n of e) {
              let e = n.trim();
              if (!e) continue;
              "~" === e ? e = R.homedir() : (e.startsWith("~/") || e.startsWith("~\\")) && (e = w.join(R.homedir(), e.slice(2))), e = e.replace(/\/\*\*$/, "").replace(/\/\*$/, ""), e = e.replace(/\\\*\*$/, "").replace(/\\\*$/, "");
              const s = w.basename(e);
              if ((s.includes("*") || s.includes("?")) && (e = w.dirname(e)), !e || "." === e) continue;
              const o = w.normalize(e);
              r.has(o) || (r.add(o), t.push(o));
            }
            return t;
          }(e.additionalReadPaths ?? []) : [],
          l = [...a],
          u = new Set(a);
        for (const e of c) u.has(e) || (u.add(e), l.push(e));
        const d = {
          cwd: t,
          readBoundary: o,
          hardcodedReadPaths: l,
          additionalReadonlyPaths: s,
          networkAccess: Ie(e.networkPolicy),
          ignoreMapping: n
        };
        return "workspace_readonly" === e.type ? {
          type: e.type,
          ...d
        } : {
          type: e.type,
          ...d,
          additionalReadwritePaths: e.additionalReadwritePaths || [],
          disableTmpWrite: e.disableTmpWrite || !1
        };
      }
      function xt(e) {
        if (!("workspace" !== e.readBoundary || "workspace_readwrite" === e.type && e.disableTmpWrite || "win32" === process.platform)) return N(e.cwd, {
          create: !0
        });
      }
      function Et(e, t, r) {
        const n = function (e) {
          const t = (0, w.join)(e, "tmp");
          return {
            TMPDIR: t,
            TMP: t,
            TEMP: t,
            TMPPREFIX: (0, w.join)(t, "sh-")
          };
        }(e);
        if (r) {
          const r = U();
          for (const [s, o] of Object.entries(U(e))) t[s] === r[s] && (n[s] = o);
        }
        return n;
      }
      function It(e) {
        if (null !== wt) return !!wt;
        try {
          const t = gt();
          return pt.info(e, `[checkBinaryAvailable] Resolved binary path: ${t}`), t ? (wt = A.existsSync(t), wt ? pt.info(e, `[checkBinaryAvailable] Binary path exists: ${wt}`) : (vt = new Error(`Sandbox binary not found at ${t}`), pt.info(e, `[checkBinaryAvailable] Binary not found at: ${t}`)), !!wt) : (vt = new Error("Sandbox binary path was not configured"), wt = !1, pt.info(e, "[checkBinaryAvailable] Binary path not set, returning false"), !1);
        } catch (t) {
          return vt = t, wt = !1, pt.info(e, `[checkBinaryAvailable] Exception checking binary: ${t}`), !1;
        }
      }