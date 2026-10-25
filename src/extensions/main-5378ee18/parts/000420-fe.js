function fe(e, t) {
        const r = function (e) {
          const {
              perUser: t,
              perRepo: r,
              teamAdmin: n
            } = e,
            o = [t, r, n].filter(e => void 0 !== e);
          if (0 === o.length) return;
          const s = o[0].type;
          for (const e of o) if (e.type !== s) throw new Error(`Cannot merge policies of different types: found "${s}" and "${e.type}". All policies must be of the same type (all workspace_readwrite, all workspace_readonly, or all insecure_none).`);
          return s;
        }(e);
        if (void 0 === r) return ve(e, t);
        switch (r) {
          case "workspace_readwrite":
            return ve(e, t);
          case "workspace_readonly":
            return function (e, t) {
              const r = t?.debug,
                n = ge(e, t),
                o = {
                  policy: ye({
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
              r && (o.debug = {
                fieldSources: n.fieldSources
              });
              return o;
            }(e, t);
          case "insecure_none":
            return function (e, t) {
              const {
                  perUser: r,
                  perRepo: n,
                  teamAdmin: o
                } = e,
                s = t?.debug,
                i = {},
                a = ce(r?.allowlistEscalated, n?.allowlistEscalated, o?.allowlistEscalated),
                l = he(r?.debugOutputDir, n?.debugOutputDir, o?.debugOutputDir),
                c = ce(r?.captureDenies, n?.captureDenies, o?.captureDenies),
                u = he(r?.enableSharedBuildCache, n?.enableSharedBuildCache, o?.enableSharedBuildCache),
                d = {
                  type: "insecure_none",
                  allowlistEscalated: a || void 0,
                  debugOutputDir: l,
                  captureDenies: c || void 0,
                  enableSharedBuildCache: u
                },
                p = Object.fromEntries(Object.entries(d).filter(([e, t]) => void 0 !== t));
              p.type = "insecure_none";
              const h = {
                policy: p
              };
              s && (h.debug = {
                fieldSources: i
              });
              return h;
            }(e, t);
          default:
            throw new Error(`Unknown policy type: ${r}`);
        }
      }
      function ge(e, t) {
        const r = t?.debug,
          {
            perUser: n,
            perRepo: o,
            teamAdmin: s
          } = e,
          i = t?.workspaceDir ?? process.cwd(),
          a = q(i),
          l = {},
          c = [n, o, s],
          u = ["perUser", "perRepo", "teamAdmin", "hardcoded"],
          d = (e, t) => {
            r && (l[e] = u[t] ?? "unknown");
          },
          p = ce(n?.disableTmpWrite, o?.disableTmpWrite, s?.disableTmpWrite);
        for (let e = c.length - 1; e >= 0; e--) if (!0 === c[e]?.disableTmpWrite) {
          d("disableTmpWrite", e);
          break;
        }
        const h = ce(n?.networkPolicyStrict, o?.networkPolicyStrict, s?.networkPolicyStrict, a.networkPolicyStrict);
        a.networkPolicyStrict && d("networkPolicyStrict", 3);
        const m = he(n?.readBoundary, o?.readBoundary, s?.readBoundary) ?? "system",
          f = he(n?.additionalReadPaths, o?.additionalReadPaths),
          g = !1 === s?.allowUserOverrideReadPaths ? ue(s.additionalReadPaths) : ue(f, s?.additionalReadPaths),
          y = "workspace" === m ? g : void 0,
          v = ue(n?.additionalReadonlyPaths, o?.additionalReadonlyPaths, s?.additionalReadonlyPaths, a.additionalReadonlyPaths),
          w = v.length > 0 ? v : void 0;
        let b = function (...e) {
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
          const o = new Set();
          for (const e of t) if (e.allow) for (const t of e.allow) o.add(t);
          const s = o.size > 0 ? [...o] : void 0;
          let i;
          for (let e = t.length - 1; e >= 0; e--) if (void 0 !== t[e].logging) {
            i = t[e].logging;
            break;
          }
          const a = {
            version: 1
          };
          return void 0 !== r && (a.default = r), void 0 !== s && (a.allow = s), n.size > 0 && (a.deny = [...n]), void 0 !== i && (a.logging = i), void 0 !== a.default || void 0 !== a.allow && 0 !== a.allow.length || void 0 !== a.deny && 0 !== a.deny.length || void 0 !== a.logging ? a : void 0;
        }(n?.networkPolicy, o?.networkPolicy, s?.networkPolicy, a.networkPolicy);
        const _ = s?.networkPolicy?.allow;
        void 0 !== _ && _.length > 0 && void 0 !== b && (b = {
          ...b,
          allow: [..._]
        }, r && (l["networkPolicy.allow"] = "teamAdmin (replace)"));
        const S = void 0 !== (x = b) ? x : {
          version: 1,
          default: "deny"
        };
        var x;
        const k = he(n?.debugOutputDir, o?.debugOutputDir, s?.debugOutputDir),
          T = ce(n?.captureDenies, o?.captureDenies, s?.captureDenies),
          E = he(n?.enableSharedBuildCache, o?.enableSharedBuildCache, s?.enableSharedBuildCache),
          C = pe(n?.ignoreMapping, o?.ignoreMapping, s?.ignoreMapping, a.ignoreMapping),
          I = function (e) {
            const t = L.filter(e => "git" === e.type).map(e => e.pattern);
            return {
              [e]: t
            };
          }(t?.gitDirParent ?? i);
        return {
          disableTmpWrite: p || void 0,
          networkPolicyStrict: h,
          readBoundary: m,
          additionalReadPaths: y,
          additionalReadonlyPaths: w,
          networkPolicy: S,
          debugOutputDir: k,
          captureDenies: T || void 0,
          enableSharedBuildCache: E,
          ignoreMapping: C,
          writeProtectionMapping: pe(n?.writeProtectionMapping, o?.writeProtectionMapping, s?.writeProtectionMapping, a.writeProtectionMapping, I),
          fieldSources: l
        };
      }
      function ye(e, t) {
        const r = Object.fromEntries(Object.entries(e).filter(([e, t]) => void 0 !== t));
        return r.type = t, r;
      }
      function ve(e, t) {
        const {
            perUser: r,
            perRepo: n,
            teamAdmin: o
          } = e,
          s = t?.debug,
          i = ge(e, t),
          a = ue(r?.additionalReadwritePaths, n?.additionalReadwritePaths, o?.additionalReadwritePaths),
          l = {
            policy: ye({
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
        return s && (l.debug = {
          fieldSources: i.fieldSources
        }), l;
      }
      var we = r(73015),
        be = r(37949),
        _e = r(33002);
      const Se = K.execFile,
        xe = new WeakMap();
      async function ke(e) {
        const t = xe.get(e);
        return t ? (r = t.pid, n = t.startTime, o = t.unrelatedPids, new Promise(e => {
          try {
            const t = new Date(),
              s = ["show", "--style", "ndjson", "--predicate", 'process=="kernel" AND eventMessage CONTAINS "Sandbox:" AND eventMessage contains "deny"', "--last", Math.ceil((t.getTime() - n.getTime()) / 1e3).toString()];
            (0, we.D9)(Se, "/usr/bin/log", s, (t, n) => {
              if (t) return void e([{
                raw: t.message
              }]);
              const s = n.split(/\r?\n/).filter(e => e.trim().length > 0),
                i = [];
              for (const e of s) try {
                const t = JSON.parse(e),
                  n = t?.eventMessage ?? "";
                if (!n || "string" != typeof n) continue;
                const s = /^Sandbox:\s+([^(]+)\((\d+)\)\s+([a-zA-Z-]+)\((\d+)\)\s+([^\s]+)\s+(.+)$/.exec(n);
                if (s) {
                  const [, e, a, l, c, u, d] = s,
                    p = Number(a);
                  i.push({
                    timestamp: t.timestamp,
                    processName: e.trim(),
                    pid: p,
                    decision: l.toLowerCase(),
                    decisionCode: Number(c),
                    operation: u,
                    target: d,
                    duplicateCount: 1,
                    raw: n,
                    relationship: Te(p, r, o)
                  });
                  continue;
                }
                const a = /^(\d+) duplicate report for Sandbox: (.+)$/.exec(n);
                if (a) {
                  const e = Number(a[1]),
                    s = a[2],
                    l = /^([^(]+)\((\d+)\)\s+([a-zA-Z-]+)\((\d+)\)\s+([^\s]+)\s+(.+)$/.exec(s);
                  if (l) {
                    const [, s, a, c, u, d, p] = l,
                      h = Number(a);
                    i.push({
                      timestamp: t.timestamp,
                      processName: s.trim(),
                      pid: h,
                      decision: c.toLowerCase(),
                      decisionCode: Number(u),
                      operation: d,
                      target: p,
                      duplicateCount: e,
                      raw: n,
                      relationship: Te(h, r, o)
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
        var r, n, o;
      }
      function Te(e, t, r) {
        return e === t ? "related" : r?.has(e) ? "probably_unrelated" : "maybe_related";
      }
      let Ee = 0;
      function Ce() {
        const e = function () {
          const e = process.env.CURSOR_SANDBOX_POLICY_DIR?.trim();
          return e ? c.resolve(e) : c.resolve(c.join(_.homedir(), ".cursor", "sandbox-policies"));
        }();
        b.mkdirSync(e, {
          recursive: !0,
          mode: 448
        });
        try {
          b.chmodSync(e, 448);
        } catch {}
        const t = Date.now();
        return t - Ee >= 9e5 && (Ee = t, function (e) {
          let t;
          try {
            t = b.readdirSync(e);
          } catch {
            return;
          }
          const r = Date.now();
          for (const n of t) {
            if (!n.startsWith("sandbox-policy-")) continue;
            const t = c.join(e, n);
            try {
              const e = b.statSync(t);
              if (!e.isFile()) continue;
              r - e.mtimeMs > 36e5 && b.unlinkSync(t);
            } catch {}
          }
        }(e)), e;
      }
      function Ie(e) {
        const t = Ce(),
          r = w.randomBytes(8).toString("hex"),
          n = c.join(t, `sandbox-policy-${r}`);
        return b.writeFileSync(n, e, {
          encoding: "utf-8",
          mode: 384
        }), n;
      }
      const Ae = "darwin" === process.platform,
        Pe = "linux" === process.platform,
        Me = (0, be.h)("shell-exec:sandbox");
      function Re(e) {
        const t = Ce();
        return e && 0 !== e.length ? e.includes(t) ? e : [...e, t] : [t];
      }
      let Oe,
        De = !0;
      function Ne() {
        return Oe;
      }
      function Fe(e) {
        "linux" === process.platform && Object.assign(e, h(e));
      }
      let Le = null,
        Ue = null,
        Be = null,
        $e = null;
      function qe(e = process.platform) {
        const t = [],
          r = new Set(),
          n = {};
        try {
          n.ripgrep = m();
        } catch {}
        for (const o of function (e = process.platform, t = _.homedir(), r = {}) {
          const n = [];
          for (const o of F) {
            if (o.platform !== e) continue;
            if ("global" === o.scope) {
              n.push(o.path);
              continue;
            }
            const s = "bundled" === o.scope ? r[o.path] : (0, c.join)(t, o.path);
            if (s) try {
              let e;
              switch (o.scope) {
                case "home":
                  e = (0, b.lstatSync)(s).isFile();
                  break;
                case "home-dir":
                  e = (0, b.lstatSync)(s).isDirectory();
                  break;
                case "bundled":
                  e = (0, b.statSync)(s).isFile();
              }
              e && n.push(s);
            } catch {}
          }
          return n;
        }(e, _.homedir(), n)) r.has(o) || (r.add(o), t.push(o));
        return t;
      }
      function je(e) {
        return {
          ...e,
          additionalReadonlyPaths: Re(e.additionalReadonlyPaths)
        };
      }
      function Je(e, t, r) {
        let n;
        e.ignoreMapping && (n = function (e, t, r, n) {
          return Xe(e, t, r, n);
        }(e.ignoreMapping, t, [], []));
        const o = function (e, t, r) {
            const n = e && e.length > 0 ? function (...e) {
                const t = {};
                for (const r of e) {
                  let e = !1;
                  try {
                    e = (0, b.existsSync)(r) && (0, b.statSync)(r).isDirectory();
                  } catch {}
                  if (e) t[r] || (t[r] = []), t[r].push("**");else {
                    const e = r.lastIndexOf("/"),
                      n = e > 0 ? r.slice(0, e) : "/",
                      o = e >= 0 ? r.slice(e + 1) : r;
                    t[n] || (t[n] = []), o ? t[n].push(o, `${o}/**`) : t[n].push("**");
                  }
                }
                return t;
              }(...e) : {},
              o = function (e, t = e => b.existsSync(e)) {
                if ((0, V.$f)(e)) return !0;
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
              s = !Pe || o ? t ?? {} : {},
              i = {
                ...n
              };
            for (const [e, t] of Object.entries(s)) i[e] ? i[e] = [...i[e], ...t] : i[e] = t;
            if (0 === Object.keys(i).length) return;
            return Xe(i, r, [], []);
          }(e.additionalReadonlyPaths, e.writeProtectionMapping, t),
          s = (i = e.readBoundary, r?.workspaceReadEnabled ?? function () {
            const e = De;
            return "function" == typeof e ? e() : e;
          }() ? i ?? "system" : "system");
        var i;
        const a = qe(),
          l = "workspace" === s ? function (e) {
            const t = [],
              r = new Set();
            for (const n of e) {
              let e = n.trim();
              if (!e) continue;
              "~" === e ? e = _.homedir() : (e.startsWith("~/") || e.startsWith("~\\")) && (e = c.join(_.homedir(), e.slice(2))), e = e.replace(/\/\*\*$/, "").replace(/\/\*$/, ""), e = e.replace(/\\\*\*$/, "").replace(/\\\*$/, "");
              const o = c.basename(e);
              if ((o.includes("*") || o.includes("?")) && (e = c.dirname(e)), !e || "." === e) continue;
              const s = c.normalize(e);
              r.has(s) || (r.add(s), t.push(s));
            }
            return t;
          }(e.additionalReadPaths ?? []) : [],
          u = [...a],
          d = new Set(a);
        for (const e of l) d.has(e) || (d.add(e), u.push(e));
        const p = {
          cwd: t,
          readBoundary: s,
          hardcodedReadPaths: u,
          additionalReadonlyPaths: o,
          networkAccess: j(e.networkPolicy),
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
      function ze(e) {
        if (!("workspace" !== e.readBoundary || "workspace_readwrite" === e.type && e.disableTmpWrite || "win32" === process.platform)) return C(e.cwd, {
          create: !0
        });
      }
      function He(e, t, r) {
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
          const r = A();
          for (const [o, s] of Object.entries(A(e))) t[o] === r[o] && (n[o] = s);
        }
        return n;
      }
      function We(e) {
        if (null !== Le) return !!Le;
        try {
          const t = Ne();
          return Me.info(e, `[checkBinaryAvailable] Resolved binary path: ${t}`), t ? (Le = b.existsSync(t), Le ? Me.info(e, `[checkBinaryAvailable] Binary path exists: ${Le}`) : (Ue = new Error(`Sandbox binary not found at ${t}`), Me.info(e, `[checkBinaryAvailable] Binary not found at: ${t}`)), !!Le) : (Ue = new Error("Sandbox binary path was not configured"), Le = !1, Me.info(e, "[checkBinaryAvailable] Binary path not set, returning false"), !1);
        } catch (t) {
          return Ue = t, Le = !1, Me.info(e, `[checkBinaryAvailable] Exception checking binary: ${t}`), !1;
        }
      }
      function Ge(e) {
        if (null !== $e) return $e;
        const t = e ?? (0, _e.q6)();
        if (Me.info(t, "[isSandboxHelperSupported] Starting sandbox support check..."), !We(t)) {
          const e = Ue?.message || "Binary check failed";
          return Be = e, Me.info(t, `[isSandboxHelperSupported] Binary not available, returning false. Reason: ${e}`), $e = !1, $e;
        }
        if ("win32" === process.platform) return Be = "Windows sandbox helper only provides network proxy, not filesystem isolation", Me.info(t, "[isSandboxHelperSupported] win32: returning false (proxy-only, no filesystem sandbox)"), $e = !1, $e;
        if ("darwin" === process.platform) return Be = null, Me.info(t, `[isSandboxHelperSupported] ${process.platform} platform, binary available, sandbox supported!`), $e = !0, $e;
        const {
          binaryPath: r,
          args: n,
          env: o
        } = Ve(t, process.cwd());
        try {
          const e = Date.now();
          (0, we.D9)(K.execFileSync, r, n, {
            stdio: ["ignore", "ignore", "pipe"],
            timeout: Ye,
            env: o,
            shell: !1
          });
          const s = Date.now() - e;
          return Be = null, Me.info(t, `[isSandboxHelperSupported] Preflight succeeded in ${s}ms, sandbox supported!`), $e = !0, $e;
        } catch (e) {
          const r = e;
          return Ke(t, {
            message: r.message,
            status: r.status,
            stderrText: r.stderr?.toString?.() || ""
          });
        }
      }
      const Ye = 15e3;
      function Ve(e, t) {
        const r = {
            sandbox: Je(je({
              type: "workspace_readwrite"
            }), t)
          },
          n = String(Ne());
        Me.info(e, `[sandboxPreflight] Running preflight with binary: ${n}`), Me.info(e, `[sandboxPreflight] CWD: ${t}`);
        const o = {
          ...process.env
        };
        Fe(o);
        return {
          binaryPath: n,
          args: ["--policy", Ie(JSON.stringify(r)), "--preflight-only", "--", "/bin/true"],
          env: o
        };
      }
      function Ke(e, t) {
        const {
          message: r,
          status: n,
          stderrText: o
        } = t;
        return Me.error(e, `[sandboxPreflight] Preflight failed: ${r}`), Me.error(e, `[sandboxPreflight] Exit status: ${n}`), o && Me.error(e, `[sandboxPreflight] Stderr: ${o}`), Be = 2 === n ? `Linux preflight failed with exit code 2 (unsupported kernel features). stderr: ${o || "none"}` : `Linux preflight failed: ${r || "unknown error"}. Exit status: ${n}. stderr: ${o || "none"}`, $e = !1, !1;
      }
      function Ze(e, t = [], r = {}, o) {
        const i = (0, _e.q6)();
        if (r.env = n(r.env), !We(i)) throw new Error(`Sandbox binary not available: ${Ue?.message || "binary not configured"}. Please build the binary or use 'insecure_none' policy.`);
        if ("insecure_none" === o.type) return (0, we.D9)(K.spawn, e, t, {
          ...r,
          windowsHide: !0
        });
        if ("workspace_readwrite" === o.type || "workspace_readonly" === o.type) return function (e, t, r, n) {
          if ("workspace_readwrite" !== n.type && "workspace_readonly" !== n.type) throw new Error("Expected workspace_readwrite or workspace_readonly policy");
          const o = String(r.cwd ?? process.cwd()),
            i = n.sandboxWorkspaceRoot ?? o;
          let a = e,
            l = t;
          if (r.shell) if ("win32" === process.platform) {
            a = "string" == typeof r.shell ? r.shell : "cmd.exe", l = ["/c", `${e} ${t.join(" ")}`];
          } else {
            a = "string" == typeof r.shell ? r.shell : "/bin/sh", l = ["-c", `${e} ${t.join(" ")}`];
          }
          const c = Je(je(n), i),
            u = ze(c);
          u && (c.additionalReadwritePaths = [...(c.additionalReadwritePaths ?? []), u]);
          const d = function (e) {
              if ("insecure_none" === e.type) return;
              const t = e.networkPolicy;
              if (void 0 === t) return;
              if (!j(t)) return;
              const r = void 0 !== t.deny && t.deny.length > 0;
              return "allow" !== t.default || r ? {
                version: 1,
                ...t
              } : void 0;
            }(n),
            p = {
              sandbox: c
            };
          void 0 !== d && (p.networkPolicy = d);
          !1 === n.networkPolicyStrict && (p.networkPolicyStrict = !1);
          const h = ["--policy", Ie(JSON.stringify(p)), "--", a, ...l],
            m = "linux" === process.platform ? s(process.env) : process.env,
            f = "linux" === process.platform && r.env ? s(r.env) : r.env,
            g = {
              ...m,
              ...f,
              CURSOR_SANDBOX: "native"
            };
          if (Fe(g), u) {
            const e = He(u, g, n.enableSharedBuildCache);
            Object.assign(g, e), g.__CURSOR_SANDBOX_OWNED_ENV = Object.keys(e).join(" "), g.__CURSOR_SANDBOX_TEMP_RESTORE = Object.entries(e).map(([e, t]) => `builtin export ${e}='${t.replace(/'/g, "'\\''")}'`).join("; ");
          }
          const y = {
            cwd: r.cwd || o,
            env: g,
            stdio: r.stdio || ["pipe", "pipe", "pipe"],
            detached: r.detached,
            windowsHide: !0
          };
          try {
            const e = new Date(),
              t = (0, we.D9)(K.spawn, String(Ne()), h, y);
            return Ae && t.pid && function (e, t) {
              xe.set(e, t);
            }(t, {
              startTime: e,
              pid: t.pid
            }), t;
          } catch (e) {
            throw new Error(`Failed to spawn sandboxed process: ${e}`);
          }
        }(e, t, r, o);
        throw new Error(`Unsupported sandbox policy: ${String(o)}`);
      }
      function Xe(e, t, r, n) {
        const o = {};
        for (const [t, r] of Object.entries(e)) {
          const e = t.startsWith("file://") ? Qe(t) : t;
          o[e] = r;
          const n = et(e);
          n !== e && (o[n] = r);
        }
        return o;
      }
      function Qe(e) {
        let t = e.replace(/^file:\/\//, "");
        return t = decodeURIComponent(t), t.length > 1 && t.endsWith("/") && (t = t.slice(0, -1)), t;
      }
      function et(e, t) {
        if ((0, V.$f)(e)) return e;
        try {
          return (t ?? b.realpathSync)(e);
        } catch {
          return e;
        }
      }
      class tt extends Error {
        reason;
        constructor(e, t) {
          super(e), this.reason = t, this.name = "SandboxUnsupportedError";
        }
      }
      const rt = "darwin" === process.platform;
      function nt(e, t = [], r = {}, o) {
        if (r.env = n(r.env), o.enableSharedBuildCache && (r = {
          ...r,
          env: {
            ...n(process.env),
            ...A(),
            ...r.env
          }
        }), "insecure_none" !== o.type) {
          if (Ge()) return Ze(e, t, r, o);
          const n = Be;
          throw new tt(`Sandbox policy '${o.type}' is not supported on this system. Ensure the sandbox helper binary is available, or use 'insecure_none'. Reason: ${n || "unknown"}`, n ?? void 0);
        }
        return function (e, t, r, n = {
          spawn: K.spawn,
          spawnWorkload: we.D9
        }) {
          return n.spawnWorkload(n.spawn, e, t, {
            ...r,
            windowsHide: !0
          });
        }(e, t, r);
      }
      function ot(e) {
        return rt ? ke(e) : Promise.resolve([]);
      }
      var st = r(98875),
        it = r(91434),
        at = r(57075);
      const lt = {
        flushIntervalMs: 50,
        maxBufferedBytes: 262144
      };
      class ct {
        writable;
        pending = [];
        pendingBytes = 0;
        flushTimeout;
        flushPromise;
        flushIntervalMs;
        maxBufferedBytes;
        constructor(e, t) {
          this.writable = e, this.flushIntervalMs = t?.flushIntervalMs ?? lt.flushIntervalMs, this.maxBufferedBytes = t?.maxBufferedBytes ?? lt.maxBufferedBytes;
        }
        async push(e, t) {
          0 !== t.length && (this.pending.push({
            type: e,
            data: t
          }), this.pendingBytes += t.length, this.pendingBytes >= this.maxBufferedBytes ? await this.flush() : this.scheduleFlush());
        }
        async flush() {
          if (this.clearFlushTimeout(), this.flushPromise) return await this.flushPromise, void (this.pendingBytes > 0 && (await this.flush()));
          if (0 === this.pendingBytes) return;
          const e = this.pending;
          this.pending = [], this.pendingBytes = 0, this.flushPromise = this.writeBufferedOutput(e);
          try {
            await this.flushPromise;
          } finally {
            this.flushPromise = void 0;
          }
        }
        async close() {
          await this.flush();
        }
        scheduleFlush() {
          void 0 === this.flushTimeout && (this.flushTimeout = setTimeout(() => {
            this.flushTimeout = void 0, this.flush();
          }, this.flushIntervalMs));
        }
        clearFlushTimeout() {
          void 0 !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = void 0);
        }
        async writeBufferedOutput(e) {
          for (const t of function (e) {
            if (0 === e.length) return [];
            const t = [];
            let r = e[0].type,
              n = [e[0].data];
            for (let o = 1; o < e.length; o++) {
              const s = e[o];
              s.type !== r ? (t.push({
                type: r,
                data: Buffer.concat(n)
              }), r = s.type, n = [s.data]) : n.push(s.data);
            }
            return t.push({
              type: r,
              data: Buffer.concat(n)
            }), t;
          }(e)) try {
            await this.writable.write(t);
          } catch {}
        }
      }
      function ut(e) {
        const t = new V.Zv();
        if (!e.bufferOutputEvents) {
          const r = (t, r) => {
            e.writable.write({
              type: t,
              data: r
            }).catch(() => {});
          };
          return e.stdout?.on("data", e => {
            const n = t.note(e);
            void 0 !== n && n.length > 0 && r("stdout", n);
          }), e.stderr?.on("data", e => {
            r("stderr", e);
          }), {
            get stdoutBytes() {
              return t.bytes;
            },
            get stdoutPrefix() {
              return t.stdoutPrefix;
            },
            async waitForOutput() {},
            async releaseHeldStdout() {
              const e = t.takeHeld();
              void 0 !== e && e.length > 0 && r("stdout", e);
            },
            dropHeldStdout() {
              t.takeHeld();
            },
            async flush() {
              await this.releaseHeldStdout();
            }
          };
        }
        const r = new ct(e.writable, e.outputLimiterOptions);
        let n;
        const o = Promise.all([dt(e.stdout, r, t), pt(e.stderr, "stderr", r)]).then(() => {}).catch(e => {
          n = e;
        });
        return {
          get stdoutBytes() {
            return t.bytes;
          },
          get stdoutPrefix() {
            return t.stdoutPrefix;
          },
          async waitForOutput() {
            if (await o, void 0 !== n) throw (e = n) instanceof Error ? e : new Error(String(e));
            var e;
          },
          async releaseHeldStdout() {
            const e = t.takeHeld();
            void 0 !== e && e.length > 0 && (await r.push("stdout", e));
          },
          dropHeldStdout() {
            t.takeHeld();
          },
          async flush() {
            await this.releaseHeldStdout(), await r.flush();
          }
        };
      }
      async function dt(e, t, r) {
        if (e) for await (const n of e) {
          const e = r.note(n);
          void 0 !== e && e.length > 0 && (await t.push("stdout", e));
        }
      }
      async function pt(e, t, r, n) {
        if (e) for await (const o of e) n?.(o), await r.push(t, o);
      }
      var ht;
      !function (e) {
        e.Zsh = "zsh", e.ZshLight = "zsh-light", e.Bash = "bash", e.PowerShell = "powershell", e.Naive = "naive";
      }(ht || (ht = {}));
      const mt = {
        TERM: "dumb",
        NO_COLOR: "1",
        FORCE_COLOR: "0",
        _ZO_DOCTOR: "0"
      };
      function ft(e, t, r, n = {
        spawn: K.spawn,
        killPid: process.kill.bind(process)
      }) {
        const o = e.pid;
        if (void 0 === o) return;
        const s = () => {
          try {
            e.kill(r);
          } catch {}
        };
        switch (t) {
          case "process_group":
            try {
              n.killPid(-o, r);
            } catch {
              s();
            }
            return;
          case "windows_tree":
            try {
              n.spawn("taskkill", ["/pid", String(o), "/t", "/f"], {
                stdio: "ignore",
                windowsHide: !0
              }).on("error", s);
            } catch {
              s();
            }
            return;
          case "single_process":
            return void s();
          default:
            throw new Error(`Unknown process tree kill mode: ${String(t)}`);
        }
      }
      function gt(e, t = [], r = {}, n, o) {
        const s = nt(e, t, {
          ...r,
          env: h(r.env ?? process.env)
        }, n);
        if (o) {
          const e = function (e) {
              return "win32" === e.platform ? "windows_tree" : e.detached ? "process_group" : "single_process";
            }({
              platform: process.platform,
              detached: !0 === r.detached
            }),
            t = () => {
              if (!s.pid) return;
              ft(s, e, "SIGTERM");
              const t = setTimeout(() => {
                !s.killed && s.pid && ft(s, e, "SIGKILL");
              }, 1e3);
              "process_group" !== e && s.once("exit", () => {
                clearTimeout(t);
              });
            };
          o.aborted ? t() : (o.addEventListener("abort", t, {
            once: !0
          }), s.once("exit", () => {
            o.removeEventListener("abort", t);
          }));
        }
        return s;
      }
      function yt(e) {
        e?.on("error", () => {});
      }
      const vt = "IFS= builtin read -r -d '' __cursor_command <&5 2>/dev/null || { builtin printf '%s\\n' 'The command did not run: a shell startup file ($BASH_ENV or .zshenv) closed or replaced file descriptor 5, which carries the command. Run it again; this shell now passes commands as arguments.' >&2; builtin exit 126; }; exec 5<&-; builtin set -- \"$__cursor_command\"; builtin unset __cursor_command; ";
      function wt(e, t) {
        return 126 === e && "" === t;
      }
      function bt() {
        return "win32" !== process.platform;
      }
      function _t(e, t) {
        const r = e.stdio.at(5);
        r instanceof at.Writable && (yt(r), r.end(`${t}\0`));
      }
      function St(e, t) {
        e && (yt(e), e.write(t), e.end());
      }
      function xt(e, t) {
        e && (yt(e), e.on("data", e => {
          t(e.toString());
        }));
      }
      function kt(e) {
        const t = e.indexOf("\n");
        return {
          cwd: e.substring(0, t),
          rest: e.substring(t)
        };
      }
      function Tt(e, t) {
        const r = `${t}\n`,
          n = e.indexOf(r);
        return n >= 0 ? e.slice(n + r.length) : e;
      }
      function Et(e, t, r) {
        const n = `${t}\n`;
        if (!e.startsWith(n)) return;
        const o = e.indexOf(`\n${r}\n`, n.length - 1);
        return o < 0 ? void 0 : e.slice(n.length, o + 1);
      }
      const Ct = "__CURSOR_BASH_STATE_START__",
        It = "__CURSOR_BASH_STATE_END__";