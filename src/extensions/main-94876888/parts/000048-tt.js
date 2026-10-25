function tt(e, t, r) {
        return r?.split ? (n = et(e, t, {
          ...(r ?? {}),
          split: !0
        }), new Promise((e, t) => {
          let r = "",
            s = "";
          n.subscribe({
            next: e => {
              "stdout" === e.source ? r += e.text : s += e.text;
            },
            error: e => {
              if (e instanceof Qe) {
                const n = new Qe(`${r}\n${e.message}`, e.exitCode, e.command, e.args, r, s);
                t(n);
              } else {
                const n = new Error(`${r}\n${e instanceof Error ? e.message : String(e)}`);
                t(n);
              }
            },
            complete: () => e([r, s])
          });
        })) : function (e) {
          return new Promise((t, r) => {
            let n = "";
            e.subscribe({
              next: e => {
                n += e;
              },
              error: e => {
                if (e instanceof Qe) {
                  const t = new Qe(`${n}\n${e.message}`, e.exitCode, e.command, e.args, n, e.stderr);
                  r(t);
                } else {
                  const t = new Error(`${n}\n${e instanceof Error ? e.message : String(e)}`);
                  r(t);
                }
              },
              complete: () => t(n)
            });
          });
        }(et(e, t, {
          ...(r ?? {}),
          split: !1
        }));
        var n;
      }
      function rt(e) {
        return void 0 !== e && ("allow" === e.default || void 0 !== e.allow && e.allow.length > 0);
      }
      function nt(...e) {
        return e.some(e => !0 === e);
      }
      function st(...e) {
        const t = new Set();
        for (const r of e) if (r) for (const e of r) t.add(ot(e));
        return [...t];
      }
      function ot(e) {
        const t = e.replace(/\\/g, "/").replace(/\/+$/, "");
        return "" === t ? "/" : /^[a-zA-Z]:$/.test(t) ? `${t}/` : t;
      }
      function it(...e) {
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
      function at(...e) {
        for (let t = e.length - 1; t >= 0; t--) if (void 0 !== e[t]) return e[t];
      }
      async function ct(e, t, r = {}) {
        if (!t) return {
          policy: {
            type: "insecure_none"
          }
        };
        if ((0, Ae.$f)(e)) return ut(t, {
          workspaceDir: e
        });
        const n = r.stat ?? E.stat,
          s = r.spawnPromise ?? tt,
          o = await n((0, c.join)(e, ".git")).then(e => e, () => null),
          i = o?.isFile() ?? !1,
          a = null !== o;
        if ("workspace_readwrite" === (u = t, u.teamAdmin?.type ?? u.perRepo?.type ?? u.perUser?.type ?? "insecure_none")) {
          let r = e;
          if (i) {
            const n = await s("git", ["rev-parse", "--git-common-dir"], {
              cwd: e
            }).then(t => (0, c.resolve)(e, t.trim()), () => null);
            if (n) {
              r = (0, c.dirname)(n);
              const s = t.perRepo,
                o = s?.ignoreMapping;
              t = {
                ...t,
                perRepo: {
                  ...s,
                  type: "workspace_readwrite",
                  additionalReadwritePaths: [...(s?.additionalReadwritePaths ?? []), n],
                  ignoreMapping: o,
                  writeProtectionMapping: it(s?.writeProtectionMapping, $(e))
                }
              };
            }
          }
          if (a) return ut(t, {
            workspaceDir: e,
            gitDirParent: r
          });
        }
        var u;
        return ut(t, {
          workspaceDir: e
        });
      }
      function ut(e, t) {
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
        if (void 0 === r) return pt(e, t);
        switch (r) {
          case "workspace_readwrite":
            return pt(e, t);
          case "workspace_readonly":
            return function (e, t) {
              const r = t?.debug,
                n = lt(e, t),
                s = {
                  policy: dt({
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
                a = nt(r?.allowlistEscalated, n?.allowlistEscalated, s?.allowlistEscalated),
                c = at(r?.debugOutputDir, n?.debugOutputDir, s?.debugOutputDir),
                u = nt(r?.captureDenies, n?.captureDenies, s?.captureDenies),
                l = at(r?.enableSharedBuildCache, n?.enableSharedBuildCache, s?.enableSharedBuildCache),
                d = {
                  type: "insecure_none",
                  allowlistEscalated: a || void 0,
                  debugOutputDir: c,
                  captureDenies: u || void 0,
                  enableSharedBuildCache: l
                },
                p = Object.fromEntries(Object.entries(d).filter(([e, t]) => void 0 !== t));
              p.type = "insecure_none";
              const f = {
                policy: p
              };
              o && (f.debug = {
                fieldSources: i
              });
              return f;
            }(e, t);
          default:
            throw new Error(`Unknown policy type: ${r}`);
        }
      }
      function lt(e, t) {
        const r = t?.debug,
          {
            perUser: n,
            perRepo: s,
            teamAdmin: o
          } = e,
          i = t?.workspaceDir ?? process.cwd(),
          a = M(i),
          c = {},
          u = [n, s, o],
          l = ["perUser", "perRepo", "teamAdmin", "hardcoded"],
          d = (e, t) => {
            r && (c[e] = l[t] ?? "unknown");
          },
          p = nt(n?.disableTmpWrite, s?.disableTmpWrite, o?.disableTmpWrite);
        for (let e = u.length - 1; e >= 0; e--) if (!0 === u[e]?.disableTmpWrite) {
          d("disableTmpWrite", e);
          break;
        }
        const f = nt(n?.networkPolicyStrict, s?.networkPolicyStrict, o?.networkPolicyStrict, a.networkPolicyStrict);
        a.networkPolicyStrict && d("networkPolicyStrict", 3);
        const h = at(n?.readBoundary, s?.readBoundary, o?.readBoundary) ?? "system",
          m = at(n?.additionalReadPaths, s?.additionalReadPaths),
          g = !1 === o?.allowUserOverrideReadPaths ? st(o.additionalReadPaths) : st(m, o?.additionalReadPaths),
          y = "workspace" === h ? g : void 0,
          _ = st(n?.additionalReadonlyPaths, s?.additionalReadonlyPaths, o?.additionalReadonlyPaths, a.additionalReadonlyPaths),
          v = _.length > 0 ? _ : void 0;
        let w = function (...e) {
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
        }(n?.networkPolicy, s?.networkPolicy, o?.networkPolicy, a.networkPolicy);
        const b = o?.networkPolicy?.allow;
        void 0 !== b && b.length > 0 && void 0 !== w && (w = {
          ...w,
          allow: [...b]
        }, r && (c["networkPolicy.allow"] = "teamAdmin (replace)"));
        const S = void 0 !== (k = w) ? k : {
          version: 1,
          default: "deny"
        };
        var k;
        const E = at(n?.debugOutputDir, s?.debugOutputDir, o?.debugOutputDir),
          x = nt(n?.captureDenies, s?.captureDenies, o?.captureDenies),
          T = at(n?.enableSharedBuildCache, s?.enableSharedBuildCache, o?.enableSharedBuildCache),
          I = it(n?.ignoreMapping, s?.ignoreMapping, o?.ignoreMapping, a.ignoreMapping),
          P = function (e) {
            const t = A.filter(e => "git" === e.type).map(e => e.pattern);
            return {
              [e]: t
            };
          }(t?.gitDirParent ?? i);
        return {
          disableTmpWrite: p || void 0,
          networkPolicyStrict: f,
          readBoundary: h,
          additionalReadPaths: y,
          additionalReadonlyPaths: v,
          networkPolicy: S,
          debugOutputDir: E,
          captureDenies: x || void 0,
          enableSharedBuildCache: T,
          ignoreMapping: I,
          writeProtectionMapping: it(n?.writeProtectionMapping, s?.writeProtectionMapping, o?.writeProtectionMapping, a.writeProtectionMapping, P),
          fieldSources: c
        };
      }
      function dt(e, t) {
        const r = Object.fromEntries(Object.entries(e).filter(([e, t]) => void 0 !== t));
        return r.type = t, r;
      }
      function pt(e, t) {
        const {
            perUser: r,
            perRepo: n,
            teamAdmin: s
          } = e,
          o = t?.debug,
          i = lt(e, t),
          a = st(r?.additionalReadwritePaths, n?.additionalReadwritePaths, s?.additionalReadwritePaths),
          c = {
            policy: dt({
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
      var ft = r(3015),
        ht = r(7949),
        mt = r(3002);
      const gt = new WeakMap();
      let yt = 0;
      function _t() {
        const e = function () {
          const e = process.env.CURSOR_SANDBOX_POLICY_DIR?.trim();
          return e ? c.resolve(e) : c.resolve(c.join(g.homedir(), ".cursor", "sandbox-policies"));
        }();
        m.mkdirSync(e, {
          recursive: !0,
          mode: 448
        });
        try {
          m.chmodSync(e, 448);
        } catch {}
        const t = Date.now();
        return t - yt >= 9e5 && (yt = t, function (e) {
          let t;
          try {
            t = m.readdirSync(e);
          } catch {
            return;
          }
          const r = Date.now();
          for (const n of t) {
            if (!n.startsWith("sandbox-policy-")) continue;
            const t = c.join(e, n);
            try {
              const e = m.statSync(t);
              if (!e.isFile()) continue;
              r - e.mtimeMs > 36e5 && m.unlinkSync(t);
            } catch {}
          }
        }(e)), e;
      }
      function vt(e) {
        const t = _t(),
          r = h.randomBytes(8).toString("hex"),
          n = c.join(t, `sandbox-policy-${r}`);
        return m.writeFileSync(n, e, {
          encoding: "utf-8",
          mode: 384
        }), n;
      }
      const wt = "darwin" === process.platform,
        bt = "linux" === process.platform,
        St = (0, ht.h)("shell-exec:sandbox");
      function kt(e) {
        const t = _t();
        return e && 0 !== e.length ? e.includes(t) ? e : [...e, t] : [t];
      }
      let Et,
        xt = !0;
      function Tt() {
        return Et;
      }
      function It(e) {
        "linux" === process.platform && Object.assign(e, function (e) {
          return u && (0, c.isAbsolute)(u) ? {
            ...p(e, u),
            CURSOR_RIPGREP_PATH: u
          } : e;
        }(e));
      }
      let Pt = null,
        Ot = null,
        Ct = null,
        At = null;
      function Rt(e = process.platform) {
        const t = [],
          r = new Set(),
          n = {};
        try {
          n.ripgrep = f();
        } catch {}
        for (const s of function (e = process.platform, t = g.homedir(), r = {}) {
          const n = [];
          for (const s of C) {
            if (s.platform !== e) continue;
            if ("global" === s.scope) {
              n.push(s.path);
              continue;
            }
            const o = "bundled" === s.scope ? r[s.path] : (0, c.join)(t, s.path);
            if (o) try {
              let e;
              switch (s.scope) {
                case "home":
                  e = (0, m.lstatSync)(o).isFile();
                  break;
                case "home-dir":
                  e = (0, m.lstatSync)(o).isDirectory();
                  break;
                case "bundled":
                  e = (0, m.statSync)(o).isFile();
              }
              e && n.push(o);
            } catch {}
          }
          return n;
        }(e, g.homedir(), n)) r.has(s) || (r.add(s), t.push(s));
        return t;
      }
      function $t(e) {
        return {
          ...e,
          additionalReadonlyPaths: kt(e.additionalReadonlyPaths)
        };
      }
      function Nt(e, t, r) {
        let n;
        e.ignoreMapping && (n = function (e, t, r, n) {
          return zt(e, t, r, n);
        }(e.ignoreMapping, t, [], []));
        const s = function (e, t, r) {
            const n = e && e.length > 0 ? function (...e) {
                const t = {};
                for (const r of e) {
                  let e = !1;
                  try {
                    e = (0, m.existsSync)(r) && (0, m.statSync)(r).isDirectory();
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
              s = function (e, t = e => m.existsSync(e)) {
                if ((0, Ae.$f)(e)) return !0;
                let r = c.resolve(e);
                for (;;) {
                  try {
                    if (t(c.join(r, ".git"))) return !0;
                  } catch {}
                  const e = c.dirname(r);
                  if (e === r) return !1;
                  r = e;
                }
              }(r),
              o = !bt || s ? t ?? {} : {},
              i = {
                ...n
              };
            for (const [e, t] of Object.entries(o)) i[e] ? i[e] = [...i[e], ...t] : i[e] = t;
            if (0 === Object.keys(i).length) return;
            return zt(i, r, [], []);
          }(e.additionalReadonlyPaths, e.writeProtectionMapping, t),
          o = (i = e.readBoundary, r?.workspaceReadEnabled ?? function () {
            const e = xt;
            return "function" == typeof e ? e() : e;
          }() ? i ?? "system" : "system");
        var i;
        const a = Rt(),
          u = "workspace" === o ? function (e) {
            const t = [],
              r = new Set();
            for (const n of e) {
              let e = n.trim();
              if (!e) continue;
              "~" === e ? e = g.homedir() : (e.startsWith("~/") || e.startsWith("~\\")) && (e = c.join(g.homedir(), e.slice(2))), e = e.replace(/\/\*\*$/, "").replace(/\/\*$/, ""), e = e.replace(/\\\*\*$/, "").replace(/\\\*$/, "");
              const s = c.basename(e);
              if ((s.includes("*") || s.includes("?")) && (e = c.dirname(e)), !e || "." === e) continue;
              const o = c.normalize(e);
              r.has(o) || (r.add(o), t.push(o));
            }
            return t;
          }(e.additionalReadPaths ?? []) : [],
          l = [...a],
          d = new Set(a);
        for (const e of u) d.has(e) || (d.add(e), l.push(e));
        const p = {
          cwd: t,
          readBoundary: o,
          hardcodedReadPaths: l,
          additionalReadonlyPaths: s,
          networkAccess: rt(e.networkPolicy),
          ignoreMapping: n
        };
        return "workspace_readonly" === e.type ? {
          type: e.type,
          ...p
        } : {
          type: e.type,
          ...p,
          additionalReadwritePaths: e.additionalReadwritePaths || [],
          disableTmpWrite: e.disableTmpWrite || !1
        };
      }
      function Mt(e) {
        if (!("workspace" !== e.readBoundary || "workspace_readwrite" === e.type && e.disableTmpWrite || "win32" === process.platform)) return S(e.cwd, {
          create: !0
        });
      }
      function Jt(e, t, r) {
        const n = function (e) {
          const t = (0, c.join)(e, "tmp");
          return {
            TMPDIR: t,
            TMP: t,
            TEMP: t,
            TMPPREFIX: (0, c.join)(t, "sh-")
          };
        }(e);
        if (r) {
          const r = k();
          for (const [s, o] of Object.entries(k(e))) t[s] === r[s] && (n[s] = o);
        }
        return n;
      }
      function jt(e) {
        if (null !== Pt) return !!Pt;
        try {
          const t = Tt();
          return St.info(e, `[checkBinaryAvailable] Resolved binary path: ${t}`), t ? (Pt = m.existsSync(t), Pt ? St.info(e, `[checkBinaryAvailable] Binary path exists: ${Pt}`) : (Ot = new Error(`Sandbox binary not found at ${t}`), St.info(e, `[checkBinaryAvailable] Binary not found at: ${t}`)), !!Pt) : (Ot = new Error("Sandbox binary path was not configured"), Pt = !1, St.info(e, "[checkBinaryAvailable] Binary path not set, returning false"), !1);
        } catch (t) {
          return Ot = t, Pt = !1, St.info(e, `[checkBinaryAvailable] Exception checking binary: ${t}`), !1;
        }
      }
      function Dt(e) {
        if (null !== At) return At;
        const t = e ?? (0, mt.q6)();
        if (St.info(t, "[isSandboxHelperSupported] Starting sandbox support check..."), !jt(t)) {
          const e = Ot?.message || "Binary check failed";
          return Ct = e, St.info(t, `[isSandboxHelperSupported] Binary not available, returning false. Reason: ${e}`), At = !1, At;
        }
        if ("win32" === process.platform) return Ct = "Windows sandbox helper only provides network proxy, not filesystem isolation", St.info(t, "[isSandboxHelperSupported] win32: returning false (proxy-only, no filesystem sandbox)"), At = !1, At;
        if ("darwin" === process.platform) return Ct = null, St.info(t, `[isSandboxHelperSupported] ${process.platform} platform, binary available, sandbox supported!`), At = !0, At;
        const {
          binaryPath: r,
          args: n,
          env: s
        } = qt(t, process.cwd());
        try {
          const e = Date.now();
          (0, ft.D9)(Re.execFileSync, r, n, {
            stdio: ["ignore", "ignore", "pipe"],
            timeout: Ft,
            env: s,
            shell: !1
          });
          const o = Date.now() - e;
          return Ct = null, St.info(t, `[isSandboxHelperSupported] Preflight succeeded in ${o}ms, sandbox supported!`), At = !0, At;
        } catch (e) {
          const r = e;
          return Ut(t, {
            message: r.message,
            status: r.status,
            stderrText: r.stderr?.toString?.() || ""
          });
        }
      }
      const Ft = 15e3;
      function qt(e, t) {
        const r = {
            sandbox: Nt($t({
              type: "workspace_readwrite"
            }), t)
          },
          n = String(Tt());
        St.info(e, `[sandboxPreflight] Running preflight with binary: ${n}`), St.info(e, `[sandboxPreflight] CWD: ${t}`);
        const s = {
          ...process.env
        };
        It(s);
        return {
          binaryPath: n,
          args: ["--policy", vt(JSON.stringify(r)), "--preflight-only", "--", "/bin/true"],
          env: s
        };
      }
      function Ut(e, t) {
        const {
          message: r,
          status: n,
          stderrText: s
        } = t;
        return St.error(e, `[sandboxPreflight] Preflight failed: ${r}`), St.error(e, `[sandboxPreflight] Exit status: ${n}`), s && St.error(e, `[sandboxPreflight] Stderr: ${s}`), Ct = 2 === n ? `Linux preflight failed with exit code 2 (unsupported kernel features). stderr: ${s || "none"}` : `Linux preflight failed: ${r || "unknown error"}. Exit status: ${n}. stderr: ${s || "none"}`, At = !1, !1;
      }
      function Bt(e, t = [], r = {}, s) {
        const i = (0, mt.q6)();
        if (r.env = n(r.env), !jt(i)) throw new Error(`Sandbox binary not available: ${Ot?.message || "binary not configured"}. Please build the binary or use 'insecure_none' policy.`);
        if ("insecure_none" === s.type) return (0, ft.D9)(Re.spawn, e, t, {
          ...r,
          windowsHide: !0
        });
        if ("workspace_readwrite" === s.type || "workspace_readonly" === s.type) return function (e, t, r, n) {
          if ("workspace_readwrite" !== n.type && "workspace_readonly" !== n.type) throw new Error("Expected workspace_readwrite or workspace_readonly policy");
          const s = String(r.cwd ?? process.cwd()),
            i = n.sandboxWorkspaceRoot ?? s;
          let a = e,
            c = t;
          if (r.shell) if ("win32" === process.platform) {
            a = "string" == typeof r.shell ? r.shell : "cmd.exe", c = ["/c", `${e} ${t.join(" ")}`];
          } else {
            a = "string" == typeof r.shell ? r.shell : "/bin/sh", c = ["-c", `${e} ${t.join(" ")}`];
          }
          const u = Nt($t(n), i),
            l = Mt(u);
          l && (u.additionalReadwritePaths = [...(u.additionalReadwritePaths ?? []), l]);
          const d = function (e) {
              if ("insecure_none" === e.type) return;
              const t = e.networkPolicy;
              if (void 0 === t) return;
              if (!rt(t)) return;
              const r = void 0 !== t.deny && t.deny.length > 0;
              return "allow" !== t.default || r ? {
                version: 1,
                ...t
              } : void 0;
            }(n),
            p = {
              sandbox: u
            };
          void 0 !== d && (p.networkPolicy = d);
          !1 === n.networkPolicyStrict && (p.networkPolicyStrict = !1);
          const f = ["--policy", vt(JSON.stringify(p)), "--", a, ...c],
            h = "linux" === process.platform ? o(process.env) : process.env,
            m = "linux" === process.platform && r.env ? o(r.env) : r.env,
            g = {
              ...h,
              ...m,
              CURSOR_SANDBOX: "native"
            };
          if (It(g), l) {
            const e = Jt(l, g, n.enableSharedBuildCache);
            Object.assign(g, e), g.__CURSOR_SANDBOX_OWNED_ENV = Object.keys(e).join(" "), g.__CURSOR_SANDBOX_TEMP_RESTORE = Object.entries(e).map(([e, t]) => `builtin export ${e}='${t.replace(/'/g, "'\\''")}'`).join("; ");
          }
          const y = {
            cwd: r.cwd || s,
            env: g,
            stdio: r.stdio || ["pipe", "pipe", "pipe"],
            detached: r.detached,
            windowsHide: !0
          };
          try {
            const e = new Date(),
              t = (0, ft.D9)(Re.spawn, String(Tt()), f, y);
            return wt && t.pid && function (e, t) {
              gt.set(e, t);
            }(t, {
              startTime: e,
              pid: t.pid
            }), t;
          } catch (e) {
            throw new Error(`Failed to spawn sandboxed process: ${e}`);
          }
        }(e, t, r, s);
        throw new Error(`Unsupported sandbox policy: ${String(s)}`);
      }
      function zt(e, t, r, n) {
        const s = {};
        for (const [t, r] of Object.entries(e)) {
          const e = t.startsWith("file://") ? Lt(t) : t;
          s[e] = r;
          const n = Vt(e);
          n !== e && (s[n] = r);
        }
        return s;
      }
      function Lt(e) {
        let t = e.replace(/^file:\/\//, "");
        return t = decodeURIComponent(t), t.length > 1 && t.endsWith("/") && (t = t.slice(0, -1)), t;
      }
      function Vt(e, t) {
        if ((0, Ae.$f)(e)) return e;
        try {
          return (t ?? m.realpathSync)(e);
        } catch {
          return e;
        }
      }
      function Kt() {
        return Ct;
      }
      class Wt extends Error {
        reason;
        constructor(e, t) {
          super(e), this.reason = t, this.name = "SandboxUnsupportedError";
        }
      }
      const Ht = "darwin" === process.platform;
      function Yt(e) {
        !function (e) {
          f();
          const {
            sandboxBinaryPath: t,
            workspaceReadEnabled: r
          } = e;
          Et || (Et = t), void 0 !== r && (xt = r);
        }(e);
      }
      function Zt(e, t = [], r = {}, s) {
        if (r.env = n(r.env), s.enableSharedBuildCache && (r = {
          ...r,
          env: {
            ...n(process.env),
            ...k(),
            ...r.env
          }
        }), "insecure_none" !== s.type) {
          if (Dt()) return Bt(e, t, r, s);
          const n = Kt();
          throw new Wt(`Sandbox policy '${s.type}' is not supported on this system. Ensure the sandbox helper binary is available, or use 'insecure_none'. Reason: ${n || "unknown"}`, n ?? void 0);
        }
        return function (e, t, r, n = {
          spawn: Re.spawn,
          spawnWorkload: ft.D9
        }) {
          return n.spawnWorkload(n.spawn, e, t, {
            ...r,
            windowsHide: !0
          });
        }(e, t, r);
      }
      function Gt(e, t) {
        if (Ht) try {
          (0, m.accessSync)("/usr/bin/sandbox-exec", m.constants.X_OK);
        } catch {
          return !1;
        }
        return Dt(t?.ctx);
      }
      var Xt;
      r(7075);
      !function (e) {
        e.Zsh = "zsh", e.ZshLight = "zsh-light", e.Bash = "bash", e.PowerShell = "powershell", e.Naive = "naive";
      }(Xt || (Xt = {}));
      "function" == typeof SuppressedError && SuppressedError;
      "function" == typeof SuppressedError && SuppressedError;
      "function" == typeof SuppressedError && SuppressedError;
      "function" == typeof SuppressedError && SuppressedError;
      "function" == typeof SuppressedError && SuppressedError;
      "function" == typeof SuppressedError && SuppressedError;